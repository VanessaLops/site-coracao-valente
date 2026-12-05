export function createHero() {
  return `
    <section class="hero" id="hero">
      <div class="container">
        <div class="hero-container">
          <div class="hero-content">
            <h1>Bem-vindo à Escolinha de Futebol Coração Valente</h1>
            <p>Desenvolvendo talentos com amor, dedicação e paixão pelo futebol. Junte-se a nós e faça parte dessa família!</p>
            <div class="hero-cta">
              <button class="btn btn-primary btn-large" onclick="document.getElementById('contato').scrollIntoView({behavior: 'smooth'})">
                Comece Agora
              </button>
              <button class="btn btn-outline btn-large" onclick="document.getElementById('sobre').scrollIntoView({behavior: 'smooth'})">
                Saiba Mais
              </button>
            </div>
          </div>
          <div class="hero-image">
            <div style="text-align: center; font-size: 150px;">⚽</div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function createAbout() {
  return `
    <section class="py-lg" id="sobre">
      <div class="container">
        <div style="text-align: center; margin-bottom: var(--spacing-3xl);">
          <h2>Sobre a Coração Valente</h2>
          <p style="max-width: 600px; margin: var(--spacing-lg) auto;">Nossa missão é desenvolver jogadores de futebol com técnica, tática e, acima de tudo, com valores morais e humanos.</p>
        </div>

        <div class="grid grid-3">
          <div class="feature">
            <div class="feature-icon">🎯</div>
            <h3 class="feature-title">Formação Técnica</h3>
            <p class="feature-text">Treinamento profissional com instrutores certificados e experiência no futebol.</p>
          </div>

          <div class="feature">
            <div class="feature-icon">❤️</div>
            <h3 class="feature-title">Valores Humanos</h3>
            <p class="feature-text">Desenvolvemos caráter, respeito e ética através do esporte.</p>
          </div>

          <div class="feature">
            <div class="feature-icon">🏆</div>
            <h3 class="feature-title">Resultados</h3>
            <p class="feature-text">Preparamos nossos alunos para competições e desenvolvimento pessoal.</p>
          </div>
        </div>

        <div style="margin-top: var(--spacing-4xl); padding: var(--spacing-2xl); background-color: #fecaca; border-radius: var(--border-radius);">
          <div class="grid grid-2">
            <div>
              <h3>Nossa História</h3>
              <p>Fundada em 2015, a Escolinha Coração Valente nasceu da paixão de seus fundadores pelo futebol e pela formação de jovens talentos. Durante esses anos, já formamos mais de 500 alunos que se tornaram jogadores profissionais, treinadores e, principalmente, boas pessoas.</p>
            </div>
            <div>
              <h3>Nossa Filosofia</h3>
              <p>Acreditamos que o futebol é mais que um esporte - é uma ferramenta poderosa para transformar vidas. Cada treino, cada gol e cada derrota é uma oportunidade de aprendizado e crescimento pessoal.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function createStats() {
  return `
    <section style="background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%); color: white;" class="py-lg">
      <div class="container">
        <div class="grid grid-4">
          <div class="stat">
            <div class="stat-number">500+</div>
            <div class="stat-label">Alunos Formados</div>
          </div>
          <div class="stat">
            <div class="stat-number">15+</div>
            <div class="stat-label">Anos de Experiência</div>
          </div>
          <div class="stat">
            <div class="stat-number">50+</div>
            <div class="stat-label">Campeonatos Vencidos</div>
          </div>
          <div class="stat">
            <div class="stat-number">10</div>
            <div class="stat-label">Instrutores Certificados</div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function createServices() {
  return `
    <section class="py-lg" id="servicos">
      <div class="container">
        <div style="text-align: center; margin-bottom: var(--spacing-3xl);">
          <h2>Nossas Categorias</h2>
          <p>Oferecemos treinamento para todas as faixas etárias, com programas especializados para cada nível.</p>
        </div>

        <div class="grid grid-3">
          <div class="card">
            <div class="card-image" style="background: linear-gradient(135deg, #fecaca, #fca5a5); display: flex; align-items: center; justify-content: center; font-size: 3rem;">🧒</div>
            <h3 class="card-title">Mirim (6-8 anos)</h3>
            <p class="card-text">Iniciação ao futebol com foco na coordenação motora e diversão. Aprendizado dos fundamentos básicos.</p>
            <div class="card-footer">
              <span class="badge badge-primary">Iniciante</span>
              <strong style="color: #dc2626;">R$ 150/mês</strong>
            </div>
          </div>

          <div class="card">
            <div class="card-image" style="background: linear-gradient(135deg, #fed7aa, #fdba74); display: flex; align-items: center; justify-content: center; font-size: 3rem;">👦</div>
            <h3 class="card-title">Infantil (9-11 anos)</h3>
            <p class="card-text">Desenvolvimento técnico e tático. Introdução a conceitos de posicionamento e jogabilidade em equipe.</p>
            <div class="card-footer">
              <span class="badge badge-success">Intermediário</span>
              <strong style="color: #10b981;">R$ 180/mês</strong>
            </div>
          </div>

          <div class="card">
            <div class="card-image" style="background: linear-gradient(135deg, #bfdbfe, #93c5fd); display: flex; align-items: center; justify-content: center; font-size: 3rem;">👨</div>
            <h3 class="card-title">Juvenil (12-17 anos)</h3>
            <p class="card-text">Treinamento intensivo com foco em competições. Preparação para seleções e oportunidades profissionais.</p>
            <div class="card-footer">
              <span class="badge badge-warning">Avançado</span>
              <strong style="color: #f59e0b;">R$ 220/mês</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function createTestimonials() {
  return `
    <section class="py-lg" id="depoimentos" style="background-color: #f9fafb;">
      <div class="container">
        <div style="text-align: center; margin-bottom: var(--spacing-3xl);">
          <h2>Depoimentos de Pais e Alunos</h2>
          <p>Veja o que dizem sobre nossa escola de futebol.</p>
        </div>

        <div class="grid grid-2">
          <div class="testimonial">
            <p class="testimonial-text">"Meu filho transformou completamente desde que começou na Coração Valente. Não só melhorou suas habilidades no futebol, mas também ganhou confiança e amizades que levarão para a vida toda."</p>
            <div class="testimonial-author">
              <div class="testimonial-avatar" style="background: linear-gradient(135deg, #fecaca, #fca5a5); display: flex; align-items: center; justify-content: center; color: #991b1b; font-size: 1.5rem; font-weight: bold;">MA</div>
              <div>
                <div class="testimonial-name">Maria Santos</div>
                <div class="testimonial-role">Mãe do aluno Lucas</div>
              </div>
            </div>
          </div>

          <div class="testimonial">
            <p class="testimonial-text">"Os instrutores são incríveis! Ensinam não apenas técnica de futebol, mas também nos ensinam sobre trabalho em equipe, respeito e disciplina. Recomendo muito!"</p>
            <div class="testimonial-author">
              <div class="testimonial-avatar" style="background: linear-gradient(135deg, #bfdbfe, #93c5fd); display: flex; align-items: center; justify-content: center; color: #1e40af; font-size: 1.5rem; font-weight: bold;">PC</div>
              <div>
                <div class="testimonial-name">Pedro Costa</div>
                <div class="testimonial-role">Aluno - Categoria Juvenil</div>
              </div>
            </div>
          </div>

          <div class="testimonial">
            <p class="testimonial-text">"Profissionalismo e dedicação. Essa é a marca da Coração Valente. Nosso filho está tendo a oportunidade de aprender com profissionais que realmente se importam."</p>
            <div class="testimonial-author">
              <div class="testimonial-avatar" style="background: linear-gradient(135deg, #d1d5db, #9ca3af); display: flex; align-items: center; justify-content: center; color: #374151; font-size: 1.5rem; font-weight: bold;">CR</div>
              <div>
                <div class="testimonial-name">Carlos Rocha</div>
                <div class="testimonial-role">Pai do aluno Felipe</div>
              </div>
            </div>
          </div>

          <div class="testimonial">
            <p class="testimonial-text">"Já treinei em várias escolinhas, mas a qualidade do ensino aqui é superior. Os treinos são bem estruturados e os instrutores conhecem realmente de futebol."</p>
            <div class="testimonial-author">
              <div class="testimonial-avatar" style="background: linear-gradient(135deg, #fed7aa, #fdba74); display: flex; align-items: center; justify-content: center; color: #92400e; font-size: 1.5rem; font-weight: bold;">AJ</div>
              <div>
                <div class="testimonial-name">Ana Julia Silva</div>
                <div class="testimonial-role">Aluna - Categoria Infantil</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
