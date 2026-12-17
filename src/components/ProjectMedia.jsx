import PlaceholderArt from './PlaceholderArt.jsx';

/** Shows a project's video, image or placeholder, in that order. */
export default function ProjectMedia({ project, playable = false }) {
  const { image, video, alt, title, format, size } = project;

  if (video && (playable || !image)) {
    return (
      <video
        src={video}
        poster={image || undefined}
        controls={playable}
        muted={!playable}
        playsInline
        preload={image ? 'none' : 'metadata'}
        aria-label={alt || title}
      />
    );
  }
  if (image) return <img src={image} alt={alt || title} loading="lazy" decoding="async" />;
  return <PlaceholderArt format={format} title={title} size={size} />;
}
