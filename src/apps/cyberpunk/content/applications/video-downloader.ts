import type { CollectionItem } from '../collections'

export const VIDEO_DOWNLOADER: CollectionItem = {
  slug: 'video-downloader',
  title: 'Video Downloader',
  summary:
    'A Chrome extension with a small local helper that downloads video and audio from YouTube and 1,800+ other sites in the quality you choose. Everything runs on your own PC.',
  date: '2026-12-07',
  status: 'Live',
  tags: ['chrome extension', 'windows', 'personal use'],
  stack: ['JavaScript', 'Chrome MV3', 'Python', 'yt-dlp', 'FFmpeg', 'PowerShell'],
  links: [
    {
      label: 'Video Downloader · ZIP · 68 KB',
      href: '/downloads/Chrome_Video_Downloader.zip',
      icon: 'la-download',
      download: true,
    },
  ],
  sections: [
    {
      title: 'What it does',
      paragraphs: [
        'The extension shows the quality picker; a Python helper on your PC runs yt-dlp and FFmpeg to do the download. It works on YouTube, Vimeo, X, Reddit, TikTok, Twitch, Dailymotion, news sites and every other site yt-dlp supports. When a site is not supported directly, it lists the video streams the page loaded and you pick one.',
        'Start a download from the Download button under every YouTube video and Short, the Download pill that appears when you hover a video on any other site, "Download video" in the right-click menu, or the toolbar popup, which also accepts a pasted link.',
        'Choose Video + Audio, Video only or Audio only, then the exact video quality (resolution, frame rate, codec, HDR, size) and audio quality. Save video as MP4, MKV or WebM, and audio as MP3, M4A, Opus, WAV or the original.',
      ],
    },
    {
      title: 'Features',
      paragraphs: [
        'Quick presets for best quality, 1080p, 720p and MP3. Embed the thumbnail, metadata, chapters and subtitles, or download only part of a video.',
        'A queue runs several downloads at once with live progress, speed and time left, plus Cancel and Retry, and keeps running after the popup closes. History keeps the last 50 downloads with Open, Show in folder and Download again.',
        'Settings cover the download folder, file name template, default quality, theme, page buttons, right-click menu, excluded sites, notifications and a cookies file for sites that need sign-in. A health check shows whether Python, yt-dlp, FFmpeg and Deno are installed and updates yt-dlp with one click.',
      ],
    },
    {
      title: 'Install',
      paragraphs: [
        '1. Download the archive and unzip it somewhere it can stay. The browser loads the extension from that folder every time it starts.',
        '2. Open PowerShell in the unzipped Video-Downloader folder and run: powershell -ExecutionPolicy Bypass -File host\\install.ps1 -InstallTools. This installs any missing tools with winget and registers the helper with Chrome, Brave and Edge.',
        '3. Open chrome://extensions (edge://extensions in Edge), turn on Developer mode, click Load unpacked and select the extension folder inside Video-Downloader, the one that contains manifest.json.',
        '4. Pin the toolbar icon from the Extensions menu. It shows download progress and opens the popup.',
        '5. The Settings page opens after installing. Under Health check every tool should show a green dot; if one is missing, install it, restart the browser and click Check again.',
      ],
    },
    {
      title: 'Requirements',
      paragraphs: [
        'Windows with Google Chrome, Microsoft Edge or Brave. The install script fetches Python, yt-dlp, FFmpeg and Deno if they are missing.',
        'If you move the folder, load the extension again from the new place and run host\\install.ps1 again. To uninstall, run host\\uninstall.ps1 and remove the extension; downloaded files are not touched.',
      ],
    },
    {
      title: 'Fair use',
      paragraphs: [
        "For personal use only. Respect creators' rights and each site's terms. DRM-protected services such as Netflix, Disney+, Prime Video and Spotify cannot be downloaded.",
      ],
    },
  ],
}
