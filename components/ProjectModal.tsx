'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

import { Lightbox } from '@/components/Lightbox';
import { getProject, type Project } from '@/content/projects';

const HASH_PREFIX = '#project-';

const projectFromHash = () =>
  window.location.hash.startsWith(HASH_PREFIX)
    ? getProject(decodeURIComponent(window.location.hash.slice(HASH_PREFIX.length)))
    : undefined;

const clearHash = () =>
  window.history.replaceState(null, '', window.location.pathname + window.location.search);

/**
 * One native <dialog> for every project card. The URL hash is the source of
 * truth: a card is a plain link to #project-<slug>, so opening adds a history
 * entry (Back closes it) and a shared link opens the project on load. The
 * dialog gives Esc, the focus trap and focus return for free.
 */
export const ProjectModal = () => {
  const dialog = useRef<HTMLDialogElement>(null);
  const [project, setProject] = useState<Project>();
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);
  /** True once the modal was opened by an in-page hash change, so Back is ours to use. */
  const openedInPage = useRef(false);
  /** Set when a close should leave the history alone (the CTA rewrites the hash itself). */
  const keepHistory = useRef(false);

  useEffect(() => {
    const sync = () => {
      const next = projectFromHash();
      const element = dialog.current;
      if (!element) return;

      if (next) {
        setProject(next);
        if (!element.open) {
          element.showModal();
          document.documentElement.style.overflow = 'hidden';
        }
      } else if (element.open) {
        keepHistory.current = true;
        element.close();
      }
    };

    const onHashChange = () => {
      openedInPage.current = true;
      sync();
    };

    sync();
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const onClose = (event: React.SyntheticEvent<HTMLDialogElement>) => {
    if (event.target !== dialog.current) return;
    setPhotoIndex(null);
    document.documentElement.style.overflow = '';
    if (keepHistory.current) {
      keepHistory.current = false;
      return;
    }
    if (!window.location.hash.startsWith(HASH_PREFIX)) return;
    if (openedInPage.current) window.history.back();
    else clearHash();
  };

  const close = () => dialog.current?.close();

  const toEnquiry = () => {
    keepHistory.current = true;
    window.history.replaceState(null, '', '#enquire');
    document.documentElement.style.overflow = '';
    dialog.current?.close();
    /* Once the dialog has handed focus back to the card (and its close event has
       run), or the focus return would scroll the page straight back up. */
    setTimeout(() => document.getElementById('enquire')?.scrollIntoView(), 60);
  };

  return (
    <dialog
      aria-labelledby="project-modal-title"
      className="project-modal bg-bone text-ink"
      onClick={(event) => event.target === dialog.current && close()}
      onClose={onClose}
      ref={dialog}
    >
      {project && (
        <div className="relative">
          <Lightbox index={photoIndex} onChange={setPhotoIndex} photos={project.gallery} />
          <button
            aria-label="Close project"
            className="bg-bone/90 text-ink hover:text-copper sticky top-3 z-10 float-right mt-3 mr-3 flex h-10 w-10 items-center justify-center rounded-full text-2xl leading-none shadow-[0_2px_12px_rgb(0_0_0/0.18)] transition-colors"
            onClick={close}
            type="button"
          >
            ×
          </button>

          <div className="relative aspect-[16/10] w-full max-[760px]:aspect-[4/3]">
            <Image
              alt={project.cover.alt}
              className="object-cover"
              fill
              sizes="(max-width: 760px) 100vw, 1100px"
              src={project.cover.src}
            />
          </div>

          <div className="px-[clamp(20px,4vw,48px)] pt-[clamp(28px,4vw,44px)] pb-[clamp(36px,5vw,56px)]">
            <p className="text-ink/50 text-[11px] tracking-[0.2em] uppercase">
              {project.location} · {project.year}
            </p>
            <h2
              className="mt-3 font-serif text-[clamp(28px,3vw,40px)] leading-tight font-normal"
              id="project-modal-title"
            >
              {project.name}
            </h2>

            <div className="auto-grid mt-6 gap-[clamp(24px,4vw,48px)]">
              <div className="flex flex-col gap-4">
                {project.body.map((paragraph) => (
                  <p className="text-ink/80 text-[15px] leading-[1.9]" key={paragraph}>
                    {paragraph}
                  </p>
                ))}
              </div>
              <div>
                <p className="eyebrow text-copper">Materials</p>
                <p className="text-ink/80 mt-3 text-[15px] leading-[1.9]">{project.materials}</p>
              </div>
            </div>

            {project.gallery.length > 0 && (
              /* Masonry via CSS columns: every photo keeps its own shape. */
              <ul className="mt-10 columns-1 gap-[clamp(14px,2vw,24px)] min-[600px]:columns-2 min-[960px]:columns-3">
                {project.gallery.map((photo, index) => (
                  <li className="mb-[clamp(14px,2vw,24px)] break-inside-avoid" key={photo.src}>
                    <button
                      aria-label={`Enlarge photo: ${photo.caption ?? photo.alt}`}
                      className="group frame-card bg-ink/6 block w-full cursor-zoom-in"
                      onClick={() => setPhotoIndex(index)}
                      type="button"
                    >
                      <Image
                        alt={photo.alt}
                        className="h-auto w-full transition-transform duration-[600ms] ease-out group-hover:scale-[1.03]"
                        height={photo.height}
                        sizes="(max-width: 600px) 100vw, (max-width: 960px) 50vw, 340px"
                        src={photo.src}
                        width={photo.width}
                      />
                    </button>
                    {photo.caption && (
                      <p className="text-ink/50 mt-2.5 text-[11px] tracking-[0.2em] uppercase">
                        {photo.caption}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            )}

            <div className="border-ink/10 mt-12 flex flex-wrap items-center justify-between gap-5 border-t pt-8">
              <p className="font-serif text-[clamp(22px,2.2vw,28px)] leading-tight">
                Planning something similar?
              </p>
              <a
                className="btn btn-primary"
                href="#enquire"
                onClick={(event) => {
                  event.preventDefault();
                  toEnquiry();
                }}
              >
                Discuss your project
              </a>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
};
