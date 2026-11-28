"""
Speech Text Sanitizer.
Cleans raw LLM markdown output (bold, headers, links, emojis, code blocks)
into clean, natural spoken prose for TTS engines.
"""

import re


def clean_for_speech(text: str) -> str:
    """Removes markdown artifacts and emojis before sending to TTS."""
    if not text:
        return ""

    # 1. Remove code blocks ```...```
    text = re.sub(r"```[\s\S]*?```", "", text)

    # 2. Remove inline code `...`
    text = re.sub(r"`[^`]*`", "", text)

    # 3. Remove markdown headers (# Title)
    text = re.sub(r"#{1,6}\s*", "", text)

    # 4. Remove bold / italics / strikethrough (**bold**, *italic*, ~~strike~~, __bold__)
    text = re.sub(r"(\*\*|__|\*|_|~~)", "", text)

    # 5. Remove markdown bullet points (- item, * item, + item)
    text = re.sub(r"^\s*[-*+]\s+", "", text, flags=re.MULTILINE)

    # 6. Remove blockquotes (> quote)
    text = re.sub(r"^\s*>\s*", "", text, flags=re.MULTILINE)

    # 7. Convert markdown links [Label](url) -> Label
    text = re.sub(r"\[([^\]]+)\]\([^\)]+\)", r"\1", text)

    # 8. Remove URLs
    text = re.sub(r"https?://\S+|www\.\S+", "", text)

    # 9. Remove emojis (which cause TTS phonemizers to stutter or say emoji names)
    emoji_pattern = re.compile(
        r"[\U00010000-\U0010ffff"
        r"\U0001F600-\U0001F64F"
        r"\U0001F300-\U0001F5FF"
        r"\U0001F680-\U0001F6FF"
        r"\U0001F1E0-\U0001F1FF"
        r"\U00002702-\U000027B0"
        r"\U000024C2-\U0001F251]+",
        flags=re.UNICODE,
    )
    text = emoji_pattern.sub("", text)

    # 10. Normalize whitespace
    text = re.sub(r"\s+", " ", text).strip()

    return text
