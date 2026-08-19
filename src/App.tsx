import "./App.css";

function App() {
  return (
    <div className="portfolio">

      {/* ================= NAVBAR ================= */}

      <nav className="navbar">

        <div className="logo">
          HIMA BINDU DAVULURI
        </div>

        <div className="nav-links">

          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#research">Research</a>
          <a href="#contact">Contact</a>

        </div>

      </nav>


      {/* ================= HERO ================= */}

      <section id="home" className="hero">

        <div className="hero-content">

          <p className="hello-text">
            HELLO, I'M
          </p>

          <h1>
            Hima Bindu
            <br />
            Davuluri
          </h1>

          <h2>
            Computer Science Engineering Student
          </h2>

          <p className="hero-description">
            I enjoy building intelligent applications, exploring
            Artificial Intelligence and Machine Learning, and turning
            ideas into practical software projects.
          </p>


          <div className="hero-buttons">

            <a
              href="#projects"
              className="primary-btn"
            >
              Explore My Work →
            </a>


            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-btn"
            >
              Download Resume
            </a>

          </div>

        </div>


        {/* ================= ANIMATED AI VISUAL ================= */}

        <div className="hero-visual">

          <div className="orbit orbit-one"></div>

          <div className="orbit orbit-two"></div>

          <div className="orbit orbit-three"></div>


          <div className="ai-core">

            <span>
              AI
            </span>

          </div>


          <div className="floating-node node-one">
            AI
          </div>

          <div className="floating-node node-two">
            ML
          </div>

          <div className="floating-node node-three">
            NLP
          </div>

          <div className="floating-node node-four">
            WEB
          </div>

        </div>

      </section>


      {/* ================= ABOUT ================= */}

      <section
        id="about"
        className="section about-section"
      >

        <div className="section-heading">

          <p className="section-label">
            ABOUT
          </p>

          <h2>
            Building.
            <br />
            Learning.
            <br />
            Growing.
          </h2>

        </div>


        <div className="about-content">

          <p>
            I am a Computer Science Engineering student with a strong
            interest in Artificial Intelligence, Machine Learning,
            Natural Language Processing, and software development.
          </p>

          <p>
            I enjoy experimenting with new technologies and building
            projects that help me turn what I learn into practical
            solutions.
          </p>

        </div>

      </section>


      {/* ================= SKILLS ================= */}

      <section
        id="skills"
        className="section"
      >

        <div className="section-heading">

          <p className="section-label">
            SKILLS
          </p>

          <h2>
            My Technical
            <br />
            Toolkit
          </h2>

        </div>


        <div className="skills-container">


          {/* PROGRAMMING */}

          <div className="skill-card">

            <h3>
              Programming
            </h3>

            <div className="skill-list">

              <span>
                Java
              </span>

              <span>
                Python
              </span>

              <span>
                JavaScript
              </span>

            </div>

          </div>


          {/* WEB DEVELOPMENT */}

          <div className="skill-card">

            <h3>
              Web Development
            </h3>

            <div className="skill-list">

              <span>
                HTML
              </span>

              <span>
                CSS
              </span>

              <span>
                React
              </span>

              <span>
                Bootstrap
              </span>

            </div>

          </div>


          {/* AI & ML */}

          <div className="skill-card">

            <h3>
              AI & ML
            </h3>

            <div className="skill-list">

              <span>
                Machine Learning
              </span>

              <span>
                NLP
              </span>

              <span>
                BERT
              </span>

              <span>
                Hugging Face
              </span>

            </div>

          </div>


          {/* TOOLS */}

          <div className="skill-card">

            <h3>
              Tools
            </h3>

            <div className="skill-list">

              <span>
                Git
              </span>

              <span>
                GitHub
              </span>

              <span>
                Postman
              </span>

              <span>
                Salesforce
              </span>

            </div>

          </div>

        </div>

      </section>


      {/* ================= PROJECTS ================= */}

      <section
        id="projects"
        className="section projects-section"
      >

        <div className="projects-heading">

          <div>

            <p className="section-label">
              PROJECTS
            </p>

            <h2>
              Selected
              <br />
              <span>Work</span>
            </h2>

          </div>


          <p className="section-intro">
            A selection of projects where I explored deep learning,
            Natural Language Processing, and Artificial Intelligence.
          </p>

        </div>


        <div className="projects-container">


          {/* ================= RAG CHATBOT ================= */}

          <article className="project-card project-featured">


            <div className="project-visual rag-visual">

              <div className="chat-circle"></div>

              <div className="chat-line line-one"></div>

              <div className="chat-line line-two"></div>

              <div className="chat-line line-three"></div>

              <div className="rag-label">
                RAG
              </div>

            </div>


            <div className="project-content">


              <div className="project-top">

                <span className="project-type">
                  AI / NLP
                </span>

              </div>


              <h3>
                RAG Chatbot
              </h3>


              <p>
                An AI-powered chatbot based on Retrieval-Augmented
                Generation, designed to retrieve relevant information
                and generate contextual responses.
              </p>


              <div className="tags">

                <span>
                  Python
                </span>

                <span>
                  NLP
                </span>

                <span>
                  RAG
                </span>

                <span>
                  LLM
                </span>

              </div>


              <a
                href="https://github.com/himabindudavuluri30/rag-chatbot"
                target="_blank"
                rel="noopener noreferrer"
                className="project-button"
              >
                View on GitHub →
              </a>

            </div>

          </article>


          {/* ================= VAE ================= */}

          <article className="project-card project-featured">


            <div className="project-visual vae-visual">


              <div className="vae-grid">

                <span></span>
                <span></span>
                <span></span>

                <span></span>
                <span></span>
                <span></span>

                <span></span>
                <span></span>
                <span></span>

              </div>


              <div className="vae-title">
                VAE
              </div>

            </div>


            <div className="project-content">


              <div className="project-top">

                <span className="project-type">
                  DEEP LEARNING
                </span>

              </div>


              <h3>
                VAE — MNIST Digit Generation
              </h3>


              <p>
                A Variational Autoencoder project focused on learning
                latent representations and generating handwritten
                digit images using the MNIST dataset.
              </p>


              <div className="tags">

                <span>
                  Python
                </span>

                <span>
                  Deep Learning
                </span>

                <span>
                  VAE
                </span>

                <span>
                  MNIST
                </span>

              </div>


              <a
                href="https://github.com/himabindudavuluri30/VAE-MNIST-Handwritten-Digit-Generation"
                target="_blank"
                rel="noopener noreferrer"
                className="project-button"
              >
                View on GitHub →
              </a>

            </div>

          </article>

        </div>

      </section>


      {/* ================= RESEARCH ================= */}

      <section
        id="research"
        className="section research-section"
      >


        <div className="section-heading">

          <p className="section-label">
            RESEARCH
          </p>

          <h2>
            Research &
            <br />
            <span>Publication</span>
          </h2>

        </div>


        <div className="research-card">


          <div className="research-decoration">

            <span>
              RESEARCH
            </span>

          </div>


          <div className="research-content">


            <p className="research-number">
              PUBLISHED RESEARCH
            </p>


            <h3>
              Research Publication
            </h3>


            <p>
              My research work has been published in Springer
              proceedings, reflecting my interest in emerging
              technologies and research-oriented problem solving.
            </p>


            <div className="research-details">


              <div>

                <span>
                  Publication
                </span>

                <strong>
                  Springer Proceedings
                </strong>

              </div>


              <div>

                <span>
                  Year
                </span>

                <strong>
                  2025
                </strong>

              </div>


            </div>


            <a
              href="https://www.atlantis-press.com/proceedings/sasi-ite-25/126020980"
              target="_blank"
              rel="noopener noreferrer"
              className="research-button"
            >
              Read Published Paper →
            </a>


          </div>

        </div>

      </section>


      {/* ================= CONTACT ================= */}

      <section
        id="contact"
        className="section contact-section"
      >


        <p className="section-label">
          CONTACT
        </p>


        <h2>
          Let's Connect
        </h2>


        <p className="contact-description">
          I'm open to learning opportunities, collaborations,
          internships, and interesting technology projects.
        </p>


        <div className="contact-links">


          {/* EMAIL */}

          <a
            href="mailto:YOUR_EMAIL_HERE"
            className="contact-button"
          >
            Email
          </a>


          {/* GITHUB */}

          <a
            href="https://github.com/himabindudavuluri30"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-button"
          >
            GitHub
          </a>


          {/* LINKEDIN */}

          <a
            href="YOUR_LINKEDIN_HERE"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-button"
          >
            LinkedIn
          </a>


        </div>

      </section>


      {/* ================= FOOTER ================= */}

      <footer>

        <p>
          © 2026 Hima Bindu Davuluri
        </p>

        <p>
          Built with React + TypeScript
        </p>

      </footer>

    </div>
  );
}

export default App;