export function cropText(textToShorten: string | null | undefined, maxLength: number) {
  return textToShorten && textToShorten.length > maxLength
    ? `${textToShorten?.slice(0, maxLength)}...`
    : textToShorten;
}
