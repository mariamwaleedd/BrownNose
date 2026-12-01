import { useEffect, useRef, useState } from 'react';
import social1 from '../assets/imgs/image 55.png';
import social2 from '../assets/imgs/social-colo.jpg';
import social3 from '../assets/imgs/image 48.png';
import social4 from '../assets/imgs/social-reqaf.jpg';
import social5 from '../assets/imgs/image 56.png';
import social6 from '../assets/imgs/social-milkyway.jpg';
import './SocialSection.css';

const INSTAGRAM_URL = 'https://www.instagram.com/brownnosecoffee/?hl=en';

const SOCIAL_POSTS = [
  {
    id: 'post-1',
    image: social1,
    caption: 'Iced oat lattes & warm waffles at our Giza bar.',
    likes: 284,
  },
  {
    id: 'post-2',
    image: social2,
    caption: 'COLO-65 fresh off the roaster — milk chocolate, molasses & mandarin.',
    likes: 347,
  },
  {
    id: 'post-3',
    image: social3,
    caption: 'Freshly roasted single-origin beans straight into the bag.',
    likes: 412,
  },
  {
    id: 'post-4',
    image: social4,
    caption: 'Pour-over drip mornings — Brown Nose × ReQaf collaboration.',
    likes: 318,
  },
  {
    id: 'post-5',
    image: social5,
    caption: 'Dialing in syrupy morning espresso shots.',
    likes: 359,
  },
  {
    id: 'post-6',
    image: social6,
    caption: 'Rich crema pulling slow into our signature espresso cup.',
    likes: 296,
  },
];

export default function SocialSection() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [likedIds, setLikedIds] = useState({});
  const [activePostIdx, setActivePostIdx] = useState(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const toggleLike = (e, id) => {
    e.stopPropagation();
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const activePost = activePostIdx !== null ? SOCIAL_POSTS[activePostIdx] : null;
  const marqueePosts = [...SOCIAL_POSTS, ...SOCIAL_POSTS];

  return (
    <section
      id="social"
      ref={sectionRef}
      className="bn-social"
      aria-labelledby="social-heading"
    >
      <div className="bn-social__container">
        <div className={`bn-social__header ${isVisible ? 'is-visible' : ''}`}>
          <div className="bn-social__handle-row">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="bn-social__icon-link"
              aria-label="Instagram @brownnosecoffee"
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
                <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
              </svg>
            </a>
            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noreferrer"
              className="bn-social__icon-link"
              aria-label="TikTok @brownnosecoffee"
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M14 4V14.5C14 16.43 12.43 18 10.5 18C8.57 18 7 16.43 7 14.5C7 12.57 8.57 11 10.5 11C11.05 11 11.57 11.13 12 11.35V7.5C11.52 7.42 11.02 7.38 10.5 7.38C6.57 7.38 3.38 10.57 3.38 14.5C3.38 18.43 6.57 21.62 10.5 21.62C14.43 21.62 17.62 18.43 17.62 14.5V9.1C18.92 10.02 20.5 10.56 22.2 10.56V7.1C19.2 7.1 17.62 5.42 17.62 4H14Z"
                  fill="currentColor"
                />
              </svg>
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="bn-social__handle"
            >
              @brownnosecoffee
            </a>
          </div>

          <h2 id="social-heading" className="bn-social__heading">
            CHECK US ON SOCIAL MEDIA
          </h2>
        </div>
      </div>

      <div
        className={`bn-social__viewport ${isVisible ? 'is-visible' : ''}`}
        aria-label="Brown Nose Instagram feed gallery"
      >
        <div className={`bn-social__track ${activePost ? 'is-paused' : ''}`}>
          {marqueePosts.map((post, idx) => {
            const sourceIdx = idx % SOCIAL_POSTS.length;
            const isDuplicate = idx >= SOCIAL_POSTS.length;
            const isLiked = !!likedIds[post.id];
            return (
              <div
                key={`${post.id}-${idx}`}
                className="bn-social-card"
                aria-hidden={isDuplicate || undefined}
              >
                <div
                  role="button"
                  tabIndex={isDuplicate ? -1 : 0}
                  className="bn-social-card__frame"
                  onClick={() => setActivePostIdx(sourceIdx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActivePostIdx(sourceIdx);
                    }
                  }}
                >
                  <img
                    src={post.image}
                    alt={post.caption}
                    className="bn-social-card__img"
                    draggable="false"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="bn-social-card__overlay">
                    <span className="bn-social-card__view">View Post</span>
                    <button
                      type="button"
                      tabIndex={isDuplicate ? -1 : 0}
                      className={`bn-social-card__like ${isLiked ? 'is-liked' : ''}`}
                      aria-label={isLiked ? 'Unlike post' : 'Like post'}
                      onClick={(e) => toggleLike(e, post.id)}
                    >
                      {isLiked ? '♥' : '♡'} {post.likes + (isLiked ? 1 : 0)}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {activePost && (
        <div
          className="bn-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setActivePostIdx(null)}
        >
          <div className="bn-lightbox" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="bn-modal__close"
              aria-label="Close photo"
              onClick={() => setActivePostIdx(null)}
            >
              ✕
            </button>
            <img
              src={activePost.image}
              alt={activePost.caption}
              className="bn-lightbox__img"
              loading="lazy"
              decoding="async"
            />
            <div className="bn-lightbox__meta">
              <p>{activePost.caption}</p>
              <div className="bn-lightbox__actions">
                <button
                  type="button"
                  onClick={() =>
                    setActivePostIdx((prev) =>
                      (prev - 1 + SOCIAL_POSTS.length) % SOCIAL_POSTS.length
                    )
                  }
                >
                  ← Prev
                </button>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="bn-lightbox__ig"
                >
                  @brownnosecoffee ↗
                </a>
                <button
                  type="button"
                  onClick={() =>
                    setActivePostIdx((prev) => (prev + 1) % SOCIAL_POSTS.length)
                  }
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
