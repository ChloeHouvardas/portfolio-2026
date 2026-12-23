import Dialog from './Dialog'
import type { MediaItem, Project } from './projectData'

const EMBED_SRC = {
  vimeo: (id: string) => `https://player.vimeo.com/video/${id}?dnt=1`,
  youtube: (id: string) => `https://www.youtube-nocookie.com/embed/${id}?rel=0`,
}

function Slide({ item, name }: { item: MediaItem; name: string }) {
  if (item.type === 'embed')
    return (
      <iframe
        className="portfolio-slide portfolio-slide--embed"
        src={EMBED_SRC[item.provider](item.id)}
        title={`${name} demo video`}
        loading="lazy"
        allow="fullscreen; picture-in-picture"
        allowFullScreen
      />
    )
  if (item.type === 'video')
    return (
      <video className="portfolio-slide" src={item.src} controls playsInline preload="metadata" />
    )
  return <img className="portfolio-slide" src={item.src} alt={item.alt} />
}

export default function ProjectDialog({
  project: p,
  onClose,
}: {
  project: Project
  onClose: () => void
}) {
  return (
    <Dialog labelledBy="project-title" className="portfolio-dialog--project" onClose={onClose}>
      <h2 id="project-title">{p.name}</h2>
      <p className="portfolio-dialog-blurb">{p.blurb}</p>
      {p.media.length > 0 && (
        <div className="portfolio-gallery" role="group" aria-label={`${p.name} gallery`} tabIndex={0}>
          {p.media.map((item) => (
            <Slide key={item.type === 'embed' ? item.id : item.src} item={item} name={p.name} />
          ))}
        </div>
      )}
      <p className="portfolio-red">{[p.hackathon, ...p.awards].join(', ')}</p>
      <p>{p.detail}</p>
      <p className="portfolio-tech">{p.tech}</p>
      {(p.links.length > 0 || p.github) && (
        <p className="portfolio-links">
          {p.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
              {l.label}
            </a>
          ))}
          {p.github && (
            <a href={p.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          )}
        </p>
      )}
    </Dialog>
  )
}
