import { heroPhoto, photos, skills, tasks, workflow } from "./content";

function ArrowIcon({ direction = "right" }: { direction?: "right" | "up" }) {
  return (
    <svg
      aria-hidden="true"
      className={direction === "up" ? "-rotate-90" : ""}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m4 10 4 4 8-9" />
    </svg>
  );
}

function ArchiveLogo() {
  return (
    <svg
      aria-hidden="true"
      width="34"
      height="34"
      viewBox="0 0 34 34"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M5 10.5h24v18H5z" />
      <path d="M3 5.5h28v5H3zM13 16h8M13 21h8" />
    </svg>
  );
}

function SectionHeading({
  index,
  eyebrow,
  title,
  text,
}: {
  index: string;
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="section-heading">
      <div className="section-heading__meta">
        <span>{index}</span>
        <span>{eyebrow}</span>
      </div>
      <div className="section-heading__body">
        <h2 className="display-title">{title}</h2>
        {text && <p>{text}</p>}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div id="top" className="site-shell">
      <header className="site-header">
        <div className="site-container header-inner">
          <a className="brand" href="#top" aria-label="Отчёт о практике — на главную">
            <ArchiveLogo />
            <span>
              <strong>Архивная практика</strong>
              <small>Отчёт о выполненной работе</small>
            </span>
          </a>

          <nav className="main-nav" aria-label="Основная навигация">
            <a href="#about">О практике</a>
            <a href="#work">Виды работ</a>
            <a href="#gallery">Фотографии</a>
            <a href="#results">Итоги</a>
          </nav>

          <a className="header-link" href="#gallery">
            Смотреть фото
            <ArrowIcon />
          </a>
        </div>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="site-container hero-grid">
            <div className="hero-copy">
              <div className="hero-kicker">
                <span>Учебная практика</span>
                <span>Архивные документы</span>
              </div>
              <h1 id="hero-title" className="display-title">
                Отчёт о прохождении <em>практики</em>
              </h1>
              <p className="hero-lead">
                Архивная обработка документов: составление описей, подготовка и прошивка дел,
                работа с картотекой, размещение томов в коробках.
              </p>
              <div className="hero-actions">
                <a className="button button--primary" href="#work">
                  Что было сделано
                  <ArrowIcon />
                </a>
                <a className="text-link" href="#about">
                  Подробнее о практике
                </a>
              </div>
              <div className="hero-note">
                <span className="hero-note__line" />
                <p>
                  Главная задача — сохранить документы и навести порядок, чтобы каждое дело было
                  легко найти.
                </p>
              </div>
            </div>

            <div className="hero-visual" aria-label="Архивные документы">
              <div className="hero-photo-wrap">
                <img
                  src="./photos/hero.jpg"
                  alt={heroPhoto.alt}
                  onError={(event) => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src = heroPhoto.src;
                  }}
                />
                <div className="hero-photo-caption">
                  <span>Бумажный архив</span>
                  <span>Опись · прошивка · хранение</span>
                </div>
              </div>
              <div className="archive-slip" aria-hidden="true">
                <span className="archive-slip__small">Архивное дело</span>
                <strong>ОПИСЬ</strong>
                <span>Документов</span>
                <i />
                <span className="archive-slip__row">Дело № ________</span>
                <span className="archive-slip__row">Том № _________</span>
              </div>
            </div>
          </div>
          <div className="site-container hero-footer">
            <span>Внимательность в каждой записи</span>
            <span>Аккуратность в каждом листе</span>
            <span>Порядок в каждом деле</span>
          </div>
        </section>

        <section id="about" className="section about-section">
          <div className="site-container">
            <SectionHeading
              index="01"
              eyebrow="О практике"
              title="Работа с документами от листа до архивной коробки"
            />
            <div className="about-grid">
              <div className="about-text">
                <p className="about-text__lead">
                  Во время практики я познакомился с основными этапами обработки бумажных
                  архивных документов и принял участие в их систематизации.
                </p>
                <p>
                  Работа включала не только механические операции с бумагой. Для каждого этапа
                  было важно понимать порядок документов, внимательно заполнять записи и
                  проверять результат. От этого зависит сохранность дел и удобство их дальнейшего
                  использования.
                </p>
                <p>
                  Выполненные задачи помогли увидеть полный путь документа: от разбора и описания
                  до прошивки, учёта в картотеке и размещения на хранение.
                </p>
              </div>
              <aside className="purpose-panel">
                <span className="purpose-panel__label">Цель практики</span>
                <h3 className="display-title">Научиться бережно и правильно работать с архивом</h3>
                <ul>
                  <li>
                    <CheckIcon />
                    Освоить последовательность архивной обработки
                  </li>
                  <li>
                    <CheckIcon />
                    Закрепить навыки описания и систематизации
                  </li>
                  <li>
                    <CheckIcon />
                    Развить аккуратность, внимание и ответственность
                  </li>
                </ul>
              </aside>
            </div>
          </div>
        </section>

        <section id="work" className="section work-section">
          <div className="site-container">
            <SectionHeading
              index="02"
              eyebrow="Виды работ"
              title="Что я делал на практике"
              text="Пять основных направлений работы, которые вместе составляют единый процесс подготовки архивных документов к учёту и хранению."
            />
            <div className="task-list">
              {tasks.map((task) => (
                <article className="task-row" key={task.number}>
                  <div className="task-number">{task.number}</div>
                  <div className="task-main">
                    <span>{task.subtitle}</span>
                    <h3>{task.title}</h3>
                    <p>{task.description}</p>
                  </div>
                  <ul className="task-points">
                    {task.points.map((point) => (
                      <li key={point}>
                        <CheckIcon />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section workflow-section" aria-labelledby="workflow-title">
          <div className="site-container">
            <div className="workflow-intro">
              <span>Общий порядок работы</span>
              <h2 id="workflow-title" className="display-title">
                От стопки документов — к готовому архивному делу
              </h2>
            </div>
            <div className="workflow-grid">
              {workflow.map((step) => (
                <article key={step.number} className="workflow-step">
                  <span className="workflow-step__number">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="gallery" className="section gallery-section">
          <div className="site-container">
            <SectionHeading
              index="03"
              eyebrow="Фотографии"
              title="Этапы практики в фотографиях"
              text="Подборка изображений, иллюстрирующих работу с бумажными документами, картотекой и архивными томами."
            />
            <div className="gallery-grid">
              {photos.map((photo, index) => (
                <figure className={`gallery-item gallery-item--${photo.layout}`} key={photo.src}>
                  <a
                    href={photo.src}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Открыть фотографию: ${photo.title}`}
                  >
                    <img
                      src={`./photos/${String(index + 1).padStart(2, "0")}.jpg`}
                      alt={photo.alt}
                      loading={index < 2 ? "eager" : "lazy"}
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = photo.src;
                      }}
                    />
                    <span className="gallery-open" aria-hidden="true">
                      <ArrowIcon direction="up" />
                    </span>
                  </a>
                  <figcaption>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h3>{photo.title}</h3>
                      <p>{photo.caption}</p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="results" className="section results-section">
          <div className="site-container">
            <SectionHeading
              index="04"
              eyebrow="Итоги"
              title="Приобретённые знания и навыки"
              text="Практика помогла закрепить не только конкретные рабочие операции, но и качества, необходимые при обращении с документами."
            />
            <div className="skills-grid">
              {skills.map((skill, index) => (
                <article className="skill-item" key={skill.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{skill.title}</h3>
                  <p>{skill.text}</p>
                </article>
              ))}
            </div>

            <div className="conclusion">
              <span className="conclusion__label">Заключение</span>
              <blockquote className="display-title">
                «Практика показала, что порядок в архиве складывается из внимания к каждой мелочи:
                к записи в описи, положению листа и месту дела на хранении».
              </blockquote>
              <p>
                Полученный опыт позволил лучше понять устройство архивной работы, освоить базовые
                операции обработки документов и сформировать ответственный подход к выполнению
                порученных задач.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-container footer-main">
          <div>
            <div className="footer-brand">
              <ArchiveLogo />
              <span>Архивная практика</span>
            </div>
            <p>Отчёт о работе с бумажными архивными документами.</p>
          </div>
          <a className="button button--light" href="#top">
            Вернуться наверх
            <ArrowIcon direction="up" />
          </a>
        </div>
        <div className="site-container footer-bottom">
          <span>Производственная практика</span>
          <span>Описание · Прошивка · Картотека · Хранение</span>
        </div>
      </footer>
    </div>
  );
}

