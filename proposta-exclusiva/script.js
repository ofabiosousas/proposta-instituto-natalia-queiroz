/**
 * Proposta Comercial 2027 — Dra. Natália Queiroz & Instituto Natália Queiroz
 * Arquitetura Editorial Motus + Interatividade do Deck de Fechamento
 */
(function () {
  'use strict';

  /* 1. Scroll progress & active nav */
  const header = document.getElementById('siteHeader');
  const progressBar = document.getElementById('scrollProgressBar');
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);

  function updateScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

    if (progressBar) progressBar.style.width = pct.toFixed(2) + '%';
    if (header) header.classList.toggle('is-scrolled', scrollTop > 16);

    let activeHref = '';
    const cursor = scrollTop + 140;
    for (const sec of sections) {
      if (sec.offsetTop <= cursor) activeHref = '#' + sec.id;
    }
    navLinks.forEach((link) => link.classList.toggle('is-active', link.getAttribute('href') === activeHref));
  }

  window.addEventListener('scroll', updateScroll, { passive: true });
  window.addEventListener('resize', updateScroll, { passive: true });
  updateScroll();

  /* 2. Fade-up reveals */
  const revealEls = Array.from(document.querySelectorAll('[data-reveal]'));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* 3. Mobile menu */
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const mobileNav = document.getElementById('mobileNav');
  function setMobileNav(open) {
    if (!mobileToggle || !mobileNav) return;
    mobileToggle.setAttribute('aria-expanded', String(open));
    mobileNav.hidden = !open;
  }
  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', () => setMobileNav(mobileToggle.getAttribute('aria-expanded') !== 'true'));
    mobileNav.querySelectorAll('a, button').forEach((el) => el.addEventListener('click', () => setMobileNav(false)));
  }

  /* 4. Interactive Motus 3-Card Closing Deck & 2-Plan Selector State */
  const planCatalog = {
    essencial: {
      name: 'Ecossistema Completo • PJ',
      price: 'R$ 2.500',
      priceFull: 'R$ 2.500/mês',
      schedule: 'Seg • Qua • Sex (até 3h/dia)',
      summaryLabel: 'Opção 01 — Ecossistema Completo (Seg, Qua e Sex • PJ)',
      selectBtnDefault: 'Selecionar Opção 01 — R$ 2.500/mês',
      selectBtnActive: '✓ Opção Selecionada — R$ 2.500/mês',
    },
    acelerado: {
      name: 'Ecossistema Acelerado • PJ',
      price: 'R$ 3.000',
      priceFull: 'R$ 3.000/mês',
      schedule: 'Segunda a Sexta (3h–4h flexível PJ)',
      summaryLabel: 'Opção 02 — Ecossistema Acelerado (Segunda a Sexta • 3h a 4h flexível PJ)',
      selectBtnDefault: 'Selecionar Opção 02 — R$ 3.000/mês',
      selectBtnActive: '✓ Opção Selecionada — R$ 3.000/mês',
    },
  };

  const state = {
    plan: 'essencial',
    focus: 'Rebranding 2027 & Marca Pessoal',
    start: 'Esta semana (início imediato)',
  };

  const benefitData = {
    'Rebranding 2027 & Marca Pessoal': {
      eyebrow: 'IMPACTO ESTRATÉGICO • REBRANDING 2027',
      title: 'Audiência própria & autoridade inquestionável',
      points: [
        'Constrói uma <strong>audiência própria e qualificada</strong>, elevando sua autoridade clínica para atrair pacientes particulares de forma orgânica e consistente.',
        'Alinha a força da marca pessoal (<strong>@dranataliaqueiroz</strong>) ao <strong>Instituto</strong>, reduzindo a dependência de ficar refém de tráfego pago.',
        'Consolida uma identidade visual de alto padrão que diferencia a clínica instantaneamente no mercado de Goiânia.',
      ],
    },
    'Reels & Cinema In-House': {
      eyebrow: 'IMPACTO ESTRATÉGICO • CINEMA & HIGH TICKET',
      title: 'Estética cinematográfica que posiciona no high ticket',
      points: [
        'Captação profissional com finalização em <strong>DaVinci Resolve</strong> que eleva imediatamente a marca pessoal e transforma a percepção da clínica para <strong>high ticket real</strong>.',
        'Traduz a excelência do laboratório de biomecânica e dos protocolos em imagens de desejo — valorizando os honorários particulares antes mesmo da primeira consulta.',
        'Reels, retratos e Stories gravados em câmera criam contraste imediato frente ao conteúdo genérico do mercado.',
      ],
    },
    'Roteiros & Criativos Estratégicos': {
      eyebrow: 'IMPACTO ESTRATÉGICO • CONTEÚDO & CONVERSÃO',
      title: 'Roteiros desenhados para atrair o paciente ideal',
      points: [
        'Criação de roteiros e conteúdos criativos pensados para <strong>atingir exatamente o público que queremos como paciente particular</strong>, filtrando curiosos.',
        'Conecta autoridade científica com comunicação persuasiva e elegante, despertando intenção real de agendamento.',
        'Apoio estratégico na criação de <strong>criativos de alta performance</strong> com visão de tráfego pago para potencializar resultados quando houver impulsionamento.',
      ],
    },
    'Sites, Landing Pages & IA': {
      eyebrow: 'IMPACTO ESTRATÉGICO • MARKETING COMO ATIVO',
      title: 'Padronização, automações & receita previsível',
      points: [
        '<strong>Padronização digital e automações</strong> que facilitam a rotina: de <strong>landing pages de alta conversão</strong> para potencializar o tráfego pago até um <strong>link da bio estratégico</strong> que converte mais.',
        'Evolução possível para ferramentas sob medida: <strong>CRM, painel de aprovação de conteúdo e mapa de scripts de vendas</strong> para a operação comercial.',
        'Transforma o marketing em um <strong>ativo real da empresa que gera receita</strong> — e não apenas um custo ou passivo mensal.',
      ],
    },
  };

  const ticketPlanName = document.getElementById('ticketPlanName');
  const ticketPrice = document.getElementById('ticketPrice');
  const ticketFocus = document.getElementById('ticketFocus');
  const ticketStart = document.getElementById('ticketStart');
  const ticketDays = document.getElementById('ticketDays');
  const modalSummaryPrice = document.getElementById('modalSummaryPrice');
  const modalSummaryFocus = document.getElementById('modalSummaryFocus');
  const modalPlanSelect = document.getElementById('modalPlanSelect');
  const modalStartSelect = document.getElementById('modalStartSelect');
  const benefitPanel = document.getElementById('focusBenefitPanel');
  const benefitEyebrow = document.getElementById('benefitEyebrow');
  const benefitTitle = document.getElementById('benefitTitle');
  const benefitList = document.getElementById('benefitList');

  function renderBenefitPanel(focusKey, animate) {
    const info = benefitData[focusKey];
    if (!info || !benefitPanel || !benefitEyebrow || !benefitTitle || !benefitList) return;

    const applyContent = () => {
      benefitEyebrow.textContent = info.eyebrow;
      benefitTitle.textContent = info.title;
      benefitList.innerHTML = info.points.map((p) => `<li>${p}</li>`).join('');
    };

    if (animate) {
      benefitPanel.classList.add('is-switching');
      setTimeout(() => {
        applyContent();
        benefitPanel.classList.remove('is-switching');
      }, 130);
    } else {
      applyContent();
    }
  }

  function syncTicketUI() {
    const activePlan = planCatalog[state.plan] || planCatalog.essencial;

    if (ticketPlanName) ticketPlanName.textContent = activePlan.name;
    if (ticketPrice) ticketPrice.textContent = activePlan.price;
    if (ticketFocus) ticketFocus.textContent = state.focus;
    if (ticketStart) ticketStart.textContent = state.start;
    if (ticketDays) ticketDays.textContent = activePlan.schedule;
    if (modalSummaryPrice) modalSummaryPrice.textContent = `${activePlan.priceFull} • Contrato PJ (90 dias)`;
    if (modalSummaryFocus) modalSummaryFocus.textContent = state.focus;
    if (modalPlanSelect) modalPlanSelect.value = state.plan;
    if (modalStartSelect) modalStartSelect.value = state.start;

    document.querySelectorAll('[data-plan-option]').forEach((btn) => {
      btn.classList.toggle('is-selected', btn.getAttribute('data-plan-option') === state.plan);
    });

    document.querySelectorAll('[data-plan-card]').forEach((card) => {
      const cardPlan = card.getAttribute('data-plan-card');
      const isSelected = cardPlan === state.plan;
      card.classList.toggle('is-selected-plan', isSelected);
      const actionBtn = card.querySelector('[data-select-plan]');
      const meta = planCatalog[cardPlan];
      if (actionBtn && meta) {
        actionBtn.textContent = isSelected ? meta.selectBtnActive : meta.selectBtnDefault;
      }
    });
  }

  function setPlan(planKey, scrollToClosing) {
    if (!planCatalog[planKey]) return;
    state.plan = planKey;
    syncTicketUI();
    if (scrollToClosing) {
      const closingSec = document.getElementById('proximos-passos');
      if (closingSec) closingSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  document.querySelectorAll('[data-select-plan]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setPlan(btn.getAttribute('data-select-plan'), true);
    });
  });

  document.querySelectorAll('[data-plan-option]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setPlan(btn.getAttribute('data-plan-option'), false);
    });
  });

  if (modalPlanSelect) {
    modalPlanSelect.addEventListener('change', () => {
      setPlan(modalPlanSelect.value, false);
    });
  }

  document.querySelectorAll('[data-focus-option]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-focus-option]').forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      state.focus = btn.getAttribute('data-focus-option') || state.focus;
      syncTicketUI();
      renderBenefitPanel(state.focus, true);
    });
  });

  document.querySelectorAll('[data-start-option]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-start-option]').forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      state.start = btn.getAttribute('data-start-option') || state.start;
      syncTicketUI();
    });
  });

  syncTicketUI();
  renderBenefitPanel(state.focus, false);

  /* 5. Print / PDF */
  [document.getElementById('headerPrintBtn'), ...Array.from(document.querySelectorAll('[data-print-trigger]'))]
    .filter(Boolean)
    .forEach((btn) => {
      btn.addEventListener('click', () => {
        revealEls.forEach((el) => el.classList.add('is-visible'));
        window.print();
      });
    });

  /* 6. Interactive Approval Modal */
  const modal = document.getElementById('approvalModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const approvalForm = document.getElementById('approvalForm');
  const stepForm = document.getElementById('modalStepForm');
  const stepSuccess = document.getElementById('modalStepSuccess');
  const confirmationReceipt = document.getElementById('confirmationReceipt');
  const whatsappConfirmLink = document.getElementById('whatsappConfirmLink');
  const copySummaryBtn = document.getElementById('copySummaryBtn');
  const copySummaryLabel = document.getElementById('copySummaryLabel');
  const editApprovalBtn = document.getElementById('editApprovalBtn');
  let latestSummary = '';

  function openModal() {
    if (!modal) return;
    syncTicketUI();
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => modal.classList.add('is-open'));
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
    setTimeout(() => { modal.hidden = true; }, 260);
  }

  document.querySelectorAll('[data-open-modal]').forEach((el) => el.addEventListener('click', openModal));
  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
  if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal && !modal.hidden) closeModal(); });

  if (approvalForm) {
    approvalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(approvalForm);
      const chosenPlanKey = (fd.get('planOption') || state.plan).toString();
      const chosenPlan = planCatalog[chosenPlanKey] || planCatalog.essencial;
      const startPref = fd.get('startPreference') || state.start;
      const notes = (fd.get('clientNotes') || '').toString().trim();
      const dateStr = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(new Date());

      const lines = [
        'Olá Fábio! Aprovei a Proposta Comercial 2027 para @dranataliaqueiroz + @institutonataliaqueiroz.',
        '',
        `• Modalidade: ${chosenPlan.summaryLabel}`,
        `• Investimento: ${chosenPlan.priceFull} (Ciclo inicial de 90 dias)`,
        `• Prioridade Semana 1: ${state.focus}`,
        `• Início / Briefing: ${startPref}`,
      ];
      if (notes) lines.push(`• Observações: ${notes}`);
      lines.push(`• Data do aceite: ${dateStr}`);

      latestSummary = lines.join('\n');
      if (confirmationReceipt) confirmationReceipt.textContent = latestSummary;
      if (whatsappConfirmLink) whatsappConfirmLink.href = 'https://wa.me/5562992172744?text=' + encodeURIComponent(latestSummary);
      if (stepForm && stepSuccess) {
        stepForm.hidden = true;
        stepSuccess.hidden = false;
      }
    });
  }

  if (editApprovalBtn) {
    editApprovalBtn.addEventListener('click', () => {
      if (stepForm && stepSuccess) {
        stepSuccess.hidden = true;
        stepForm.hidden = false;
      }
    });
  }

  if (copySummaryBtn && copySummaryLabel) {
    copySummaryBtn.addEventListener('click', async () => {
      if (!latestSummary) return;
      try {
        await navigator.clipboard.writeText(latestSummary);
      } catch (_err) {
        const ta = document.createElement('textarea');
        ta.value = latestSummary;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      copySummaryLabel.textContent = 'Resumo Copiado!';
      setTimeout(() => { copySummaryLabel.textContent = 'Copiar Resumo'; }, 2400);
    });
  }
})();
