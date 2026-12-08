-- Attach the bundled NEXORA branded artwork to seeded products that do not
-- already have an administrator-uploaded image. Existing uploads are preserved.
update public.products
set image_url = '/products/' || slug || '.svg'
where (image_url is null or btrim(image_url) = '')
  and slug in (
  'netflix-premium-4k',
  'netflix-premium-4k-3-months',
  'amazon-prime-video',
  'disney-plus-premium',
  'hoichoi-premium',
  'zee5-premium',
  'chorki-premium',
  'chatgpt-plus',
  'chatgpt-plus-3-months',
  'claude-pro',
  'google-gemini-advanced',
  'perplexity-pro',
  'midjourney-standard',
  'elevenlabs-creator',
  'coursera-plus',
  'udemy-premium-bundle',
  'skillshare-premium',
  'duolingo-super',
  'linkedin-learning',
  'microsoft-365-family',
  'canva-pro',
  'adobe-creative-cloud',
  'notion-plus',
  'grammarly-premium',
  'google-workspace-business',
  'spotify-premium-individual',
  'youtube-premium',
  'playstation-plus-essential',
  'xbox-game-pass-ultimate',
  'netflix-spotify-combo',
  'figma-professional',
  'envato-elements',
  'freepik-premium'
  );
