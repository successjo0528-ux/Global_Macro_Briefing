"""
Translation, Lead Summary Cleaning, and Topic Tagging module (v3.0).
- Translates clean English text first without Konglish pre-injection
- Uses dual free Google Translate endpoints with Hangul validation
- Eliminates repetitive 3-sentence boilerplate summaries
- Extracts concise #topic tags for quick scanning
"""

import html
import json
import re
import time
import urllib.parse
import urllib.request
from difflib import SequenceMatcher
from typing import List

UA_HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
    )
}

POST_GLOSSARY = [
    (re.compile(r"\bFederal Reserve\b", re.IGNORECASE), "연준"),
    (re.compile(r"\bNvidia\b", re.IGNORECASE), "엔비디아"),
    (re.compile(r"\bDeepSeek\b", re.IGNORECASE), "딥시크"),
    (re.compile(r"연방준비제도이사회|연방준비제도"), "연준"),
    (re.compile(r"재무부 일반 계정"), "재무부 TGA"),
    (re.compile(r"월스트리트저널"), "WSJ"),
]

TAG_RULES = [
    ("#연준", re.compile(r"(?:\bfed\b|\bfomc\b|\bpowell\b|\bwarsh\b|연준|파월|워시|기준금리)", re.I)),
    ("#유럽·EU", re.compile(r"(?:\becb\b|\beurozone\b|\beu\b|\bboe\b|\bgerman(?:y)?\b|\beurope(?:an)?\b|유럽|유로존|유럽중앙은행|영란은행|독일|프랑스|영국)", re.I)),
    ("#금리", re.compile(r"(?:\brate\s*(?:cut|hike)\b|\byields?\b|\btreasur(?:y|ies)\b|금리|국채|국고채|수익률)", re.I)),
    ("#물가", re.compile(r"(?:\binflation\b|\bcpi\b|\bpce\b|물가|인플레)", re.I)),
    ("#TGA·부채", re.compile(r"(?:\btga\b|\bdebt\b|\bdeficit\b|\bqra\b|\bbessent\b|국가부채|재정적자|베센트)", re.I)),
    ("#환율·엔화", re.compile(r"(?:\byen\b|\bboj\b|\bcurrency\b|\bforex\b|\busd/krw\b|환율|원/달러|달러/원|엔화|원화|일본은행)", re.I)),
    ("#외국인수급", re.compile(r"(?:\bforeign\s+(?:investors?|inflows?|outflows?)\b|외국인|순매수|순매도)", re.I)),
    ("#증시", re.compile(r"(?:\bs&p\s*500\b|\bnasdaq\b|\bkospi\b|\bkosdaq\b|\bstocks?\b|\bequities\b|코스피|코스닥|증시|뉴욕증시)", re.I)),
    ("#한은·국내", re.compile(r"(?:\bbok\b|한국은행|금통위|가계부채|주담대|수출)", re.I)),
    ("#AI·반도체", re.compile(r"(?:\bai\b|\bhbm\b|\bnvidia\b|\btsmc\b|\bdeepseek\b|\bsemiconductors?\b|반도체|엔비디아|하이닉스|삼성전자|딥시크)", re.I)),
    ("#전력·원자재", re.compile(r"(?:\bpower\s*grid\b|\btransformer\b|\bcopper\b|\brare\s*earths?\b|\bgold\b|\boil\b|\bwti\b|전력망|변압기|원전|구리|희토류|금값|국제유가|원유)", re.I)),
    ("#관세·지정학", re.compile(r"(?:\btariffs?\b|\biran\b|\bhormuz\b|\bukraine\b|\bsanctions?\b|관세|이란|호르무즈|우크라이나|지정학|제재)", re.I)),
]


def has_hangul(text: str) -> bool:
    return bool(re.search(r"[가-힣]", text or ""))


def clean_html(raw_html: str) -> str:
    """Remove HTML tags, decode HTML entities, and normalize whitespace safely."""
    if not raw_html:
        return ""
    text = html.unescape(raw_html)
    text = re.sub(r"<[^>]+>", " ", text)
    text = text.replace("\xa0", " ")
    text = re.sub(r"\s+", " ", text)
    return text.strip()


def apply_post_glossary(text: str) -> str:
    """Normalize common Korean financial terms AFTER successful Korean translation."""
    if not text:
        return ""
    out = text
    for pattern, repl in POST_GLOSSARY:
        out = pattern.sub(repl, out)
    out = re.sub(r"\s+", " ", out).strip()
    return out


def _translate_gtx(clean_text: str) -> str:
    url = (
        "https://translate.googleapis.com/translate_a/single"
        "?client=gtx&sl=en&tl=ko&dt=t&q=" + urllib.parse.quote(clean_text)
    )
    req = urllib.request.Request(url, headers=UA_HEADERS)
    with urllib.request.urlopen(req, timeout=8) as resp:
        result = json.loads(resp.read().decode("utf-8"))
    parts = [part[0] for part in (result[0] or []) if part and part[0]]
    return "".join(parts).strip()


def _translate_clients5(clean_text: str) -> str:
    url = (
        "https://clients5.google.com/translate_a/t"
        "?client=dict-chrome-ex&sl=en&tl=ko&q=" + urllib.parse.quote(clean_text)
    )
    req = urllib.request.Request(url, headers=UA_HEADERS)
    with urllib.request.urlopen(req, timeout=8) as resp:
        result = json.loads(resp.read().decode("utf-8"))
    if isinstance(result, list) and result:
        first = result[0]
        if isinstance(first, str):
            return first.strip()
        if isinstance(first, list) and first:
            return str(first[0]).strip()
    return ""


def translate_to_korean(text: str, max_retries: int = 2) -> str:
    """
    Translate English text cleanly into Korean.
    Never injects Korean words before translation; falls back cleanly to original English on failure.
    """
    clean_text = clean_html(text)
    if not clean_text:
        return ""
    if has_hangul(clean_text) and len(re.findall(r"[가-힣]", clean_text)) >= 3:
        return clean_text

    for attempt in range(max_retries):
        try:
            translated = _translate_gtx(clean_text)
            if translated and has_hangul(translated):
                return apply_post_glossary(translated)
        except Exception:
            pass
        time.sleep(0.25 * (attempt + 1))

    try:
        translated = _translate_clients5(clean_text)
        if translated and has_hangul(translated):
            return apply_post_glossary(translated)
    except Exception:
        pass

    return clean_text


def strip_wire_prefixes(text: str) -> str:
    """Strip common Korean/English newsroom prefixes and trailing publisher tags."""
    s = clean_html(text)
    if not s:
        return ""
    s = re.sub(r"^\([^)]*(?:연합뉴스|뉴시스|뉴스1|로이터|블룸버그)\)\s*[^=]{1,30}=\s*", "", s).strip()
    s = re.sub(r"^\[[^\]]*(?:기자|특파원|이데일리|매일경제|한국경제|아시아경제|서울경제)[^\]]*\]\s*", "", s).strip()
    s = re.sub(r"\s+-\s+[^-]{1,35}$", "", s).strip()
    return s


def extract_complete_sentences(text: str, min_first: int = 45, max_chars: int = 240, require_hangul: bool = False) -> str:
    """
    Extract complete sentence(s) ending with proper punctuation without cutting mid-word.
    Drops trailing ellipsis fragments ('...', '..', '…') or unterminated sentences.
    """
    s = strip_wire_prefixes(text)
    if not s:
        return ""
    if require_hangul and not has_hangul(s):
        return ""

    # Split after sentence-ending punctuation followed by whitespace (avoid decimals/initials),
    # and also split Korean sentence endings glued without a space (e.g. "재가했다.김성완", "관측이다.19일")
    raw_parts = re.split(
        r"(?<=[.!?])\s+|(?<=[다요음까][.!?])(?=[가-힣A-Z0-9“\"'(\[])|(?<=[다요음까][.!?][”\"'’])(?=[가-힣A-Z0-9“\"'(\[])",
        s,
    )
    complete: List[str] = []
    for part in raw_parts:
        p = part.strip()
        if not p:
            continue
        # Drop truncated fragments ending with ellipsis
        if p.endswith(("...", "..", "…")):
            continue
        # Must end with a real terminator (e.g. '.', '!', '?' or Korean '다', '요' + optional quote)
        if not re.search(r'(?:[.!?]|다|요|음|까)[”"\'’)\]]*$', p):
            continue
        if len(p) < 15:
            continue
        complete.append(p)

    if not complete:
        # Handle clean English official RSS standfirsts (e.g., FT) that omit a trailing period
        if (
            not require_hangul
            and 30 <= len(s) <= 180
            and not s.endswith(("...", "..", "…"))
            and not re.search(
                r"\b(?:the|a|an|of|to|in|for|with|on|at|by|from|as|and|or|but|that|which|who|is|are|was|were)\s*$",
                s,
                re.I,
            )
        ):
            return f"{s}."
        return ""

    picked = complete[0]
    if len(picked) < min_first and len(complete) >= 2:
        combined = f"{picked} {complete[1]}"
        if len(combined) <= max_chars:
            picked = combined

    if len(picked) > max_chars:
        # If even the first sentence exceeds max_chars, do not chop with '...' if avoidable;
        # only drop if it's unreasonably huge (> 320 chars)
        if len(picked) > 320:
            return ""
    return picked


def clean_lead_summary(title_ko: str, raw_lead_ko: str, publisher: str = "") -> str:
    """
    Return a concise, complete-sentence Korean 1-line summary ONLY when the lead carries
    genuine factual content distinct from the headline. Never returns English or '...' fragments.
    """
    lead = extract_complete_sentences(raw_lead_ko, min_first=45, max_chars=220, require_hangul=True)
    if not lead or len(lead) < 20:
        return ""
    if not has_hangul(lead) or lead.endswith(("...", "..", "…")):
        return ""

    t_norm = re.sub(r"\s+", " ", (title_ko or "").strip()).lower()
    l_norm = lead.lower()

    if l_norm == t_norm or l_norm in t_norm or t_norm in l_norm:
        return ""
    if publisher and l_norm.replace(publisher.lower(), "").strip(" .,-") == t_norm:
        return ""
    if SequenceMatcher(None, t_norm, l_norm).ratio() >= 0.72:
        return ""

    return lead


def extract_topic_tags(title_ko: str, title_en: str = "", summary_ko: str = "") -> List[str]:
    """Extract up to 3 concise macro topic tags using boundary-safe regexes."""
    blob = f"{title_ko} {title_en} {summary_ko}"
    tags: List[str] = []
    for tag, pattern in TAG_RULES:
        if pattern.search(blob):
            tags.append(tag)
            if len(tags) >= 3:
                break
    return tags


def get_google_translated_url(original_url: str) -> str:
    """Return Google Translate web proxy URL that opens the full article in Korean."""
    if not original_url:
        return ""
    return f"https://translate.google.com/translate?sl=auto&tl=ko&u={urllib.parse.quote(original_url)}"
