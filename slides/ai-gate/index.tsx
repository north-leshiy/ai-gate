import type { DesignSystem, Page, SlideMeta } from '@open-slide/core';
import type { ReactNode } from 'react';
import paymentRoutes from './assets/payment-routes.svg';
import qrTelegram from './assets/qr-telegram-reference.png';
import clients from './assets/techweek/clients.svg';
import logoAaaconf from './assets/techweek/conf-logos/aaaconf.svg';
import logoAgenticdevconf from './assets/techweek/conf-logos/agenticdevconf.png';
import logoAinativeconf from './assets/techweek/conf-logos/ainativeconf.svg';
import logoCtoconf from './assets/techweek/conf-logos/ctoconf.svg';
import logoPodlodkaCrew from './assets/techweek/conf-logos/podlodka-crew.svg';
import logoPyhconf from './assets/techweek/conf-logos/pyhconf.svg';
import logoTeamleadconf from './assets/techweek/conf-logos/teamleadconf.svg';
import logoTechleadconf from './assets/techweek/conf-logos/techleadconf.svg';
import artelMark from './assets/techweek/products/artel-mark.svg';
import kordonMark from './assets/techweek/products/kordon-mark.svg';
import talentmindLogo from './assets/techweek/products/talentmind.svg';

export const design: DesignSystem = {
  palette: { bg: '#ffffff', text: '#17202c', accent: '#1657a5' },
  fonts: {
    display: 'Arial, "Liberation Sans", sans-serif',
    body: 'Arial, "Liberation Sans", sans-serif',
  },
  typeScale: { hero: 108, body: 44 },
  radius: 16,
};

const styles = `
.ai-gate-slide {
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  padding: 92px 112px;
  background: var(--osd-bg);
  color: var(--osd-text);
  font: var(--osd-size-body) / 1.32 var(--osd-font-body);
}
.ai-gate-slide :is(h1, h2, h3) {
  font-family: var(--osd-font-display);
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -0.035em;
  margin: 0;
}
.ai-gate-slide h2 {
  font-size: 80px;
  margin-bottom: 48px;
}
.ai-gate-slide .title-emoji {
  display: inline-block;
  margin-inline-start: 0.15em;
  font: 0.75em / 1 "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif;
  letter-spacing: normal;
}
.ai-gate-slide p {
  margin: 0;
}
.ai-gate-slide .accent {
  color: var(--osd-accent);
}
.ai-gate-slide .speaker {
  font-size: 42px;
  line-height: 1.35;
}
.ai-gate-slide .speaker strong {
  display: block;
}
.ai-gate-slide.cover {
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.ai-gate-slide .cover-title {
  font-size: var(--osd-size-hero);
  max-width: 1630px;
  margin-bottom: 64px;
}
.ai-gate-slide .bio-list,
.ai-gate-slide .bio-list ul {
  margin: 0;
  padding-left: 52px;
  list-style: disc;
}
.ai-gate-slide .bio-list ul {
  margin-top: 12px;
}
.ai-gate-slide .bio-list li::marker {
  color: var(--osd-accent);
}
.ai-gate-slide .bio-list > li + li {
  margin-top: 18px;
}
.ai-gate-slide .bio-list ul > li + li {
  margin-top: 9px;
}
.ai-gate-slide .conference-logos {
  display: grid;
  grid-template-columns: repeat(8, minmax(0, 1fr));
  gap: 30px;
  margin: 18px 0 22px;
}
.ai-gate-slide .conference-logos img {
  width: 100%;
  height: 52px;
  object-fit: contain;
  filter: grayscale(1);
}
.ai-gate-slide.company h2 {
  margin-bottom: 38px;
}
.ai-gate-slide .client-logos {
  position: relative;
  height: 660px;
  overflow: clip;
}
.ai-gate-slide .client-logos img {
  /* The source SVG has whitespace around its grid of logos. */
  position: absolute;
  top: -274px;
  left: -94px;
  width: 1890px;
  max-width: none;
}
.ai-gate-slide .product-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 36px;
}
.ai-gate-slide .product {
  box-sizing: border-box;
  min-height: 580px;
  padding: 36px;
  border: 2px solid #dfe4eb;
  border-radius: var(--osd-radius);
}
.ai-gate-slide .product-heading {
  display: flex;
  align-items: center;
  gap: 18px;
  min-height: 106px;
  margin-bottom: 36px;
  font-size: 52px;
}
.ai-gate-slide .product-mark {
  flex: none;
  width: 72px;
  height: 72px;
}
.ai-gate-slide .product-ai {
  color: #896519;
}
.ai-gate-slide .talentmind-logo {
  width: 310px;
  height: auto;
}
.ai-gate-slide .product p {
  font-size: 40px;
  line-height: 1.38;
}
.ai-gate-slide.closing {
  display: grid;
  grid-template-columns: 1fr 440px;
  align-items: center;
  gap: 88px;
}
.ai-gate-slide.closing h2 {
  font-size: var(--osd-size-hero);
  margin-bottom: 44px;
}
.ai-gate-slide .telegram {
  margin: 0;
  text-align: center;
  font-size: 36px;
}
.ai-gate-slide .telegram img {
  display: block;
  width: 100%;
  height: auto;
  margin-bottom: 16px;
}
.ai-gate-slide.talk-slide {
  --talk-line: #dfe4eb;
  --talk-fill: #f3f6fa;
  --talk-muted: #405269;
  font-size: 40px;
  line-height: 1.32;
}
.ai-gate-slide.talk-slide h2 {
  font-size: 74px;
  margin-bottom: 42px;
}
.talk-slide .section-label {
  margin-bottom: 18px;
  color: var(--osd-accent);
  font-size: 30px;
  font-weight: 700;
}
.ai-gate-slide.agenda {
  display: flex;
  flex-direction: column;
}
.talk-slide .agenda-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: center;
  gap: 28px;
  padding-bottom: 72px;
}
.talk-slide .agenda-focus {
  color: var(--osd-accent);
  font-family: var(--osd-font-display);
  font-size: 88px;
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.035em;
}
.talk-slide .agenda-detail {
  max-width: 1160px;
  font-size: 54px;
  line-height: 1.2;
}
.talk-slide .talk-facts {
  margin: 0;
}
.talk-slide .talk-facts > div {
  display: grid;
  grid-template-columns: minmax(0, 450px) minmax(0, 1fr);
  gap: 48px;
  padding: 23px 0;
  border-top: 2px solid var(--talk-line);
}
.talk-slide .talk-facts dt,
.talk-slide .policy-rows dt {
  font-weight: 700;
}
.talk-slide .talk-facts dd,
.talk-slide .policy-rows dd {
  margin: 0;
}
.talk-slide .talk-columns {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 40px;
  align-items: stretch;
}
.talk-slide .talk-columns.three {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
.talk-slide .talk-card {
  padding: 36px;
  border: 2px solid var(--talk-line);
  border-radius: var(--osd-radius);
}
.talk-slide h3 {
  font-size: 44px;
  margin-bottom: 22px;
}
.talk-slide .talk-card ul {
  margin: 0;
  padding-left: 36px;
  list-style: disc;
}
.talk-slide .talk-card li + li {
  margin-top: 16px;
}
.talk-slide p.talk-callout {
  margin-top: 38px;
  padding: 24px 30px;
  border-left: 5px solid var(--osd-accent);
  background: #edf4fd;
  font-size: 38px;
}
.talk-slide .routing-diagram {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 440px minmax(0, 1fr);
  align-items: center;
  gap: 158px;
  height: 472px;
  margin: 0;
  position: relative;
}
.talk-slide .routing-links {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  color: var(--osd-accent);
  pointer-events: none;
}
.talk-slide .routing-diagram > div {
  position: relative;
}
.talk-slide .routing-diagram h3 {
  margin: 0 0 12px;
  font-size: 36px;
  line-height: 40px;
}
.talk-slide .routing-nodes {
  display: grid;
  gap: 14px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.talk-slide .routing-nodes li {
  display: flex;
  align-items: center;
  height: 70px;
  padding: 0 24px;
  border: 2px solid var(--talk-line);
  border-radius: var(--osd-radius);
  background: var(--talk-fill);
  font-size: 36px;
}
.talk-slide .routing-destinations {
  display: grid;
  gap: 22px;
}
.talk-slide .routing-hub {
  padding: 34px 26px;
  border: 2px solid var(--osd-accent);
  border-radius: var(--osd-radius);
  background: #edf4fd;
  text-align: center;
}
.talk-slide .routing-hub h3 {
  color: var(--osd-accent);
  font-size: 55px;
  line-height: 1.08;
}
.talk-slide .routing-hub p {
  font-size: 34px;
  color: var(--talk-muted);
}
.talk-slide .budget-points {
  display: grid;
  gap: 34px;
  max-width: 1540px;
  margin: 0;
}
.talk-slide .budget-points dt {
  margin-bottom: 6px;
  font-size: 44px;
  font-weight: 700;
}
.talk-slide .budget-points dd {
  margin: 0;
}
.talk-slide .budget-takeaway {
  max-width: 1460px;
  margin-top: 40px;
  color: var(--osd-accent);
  font-weight: 700;
}
.talk-slide .failover-flow {
  --route-height: 214px;
  --route-gap: 44px;
  --route-unavailable: #a8262f;
  display: grid;
  grid-template:
    'clients inbound gateway branch unavailable primary' var(--route-height)
    'clients inbound gateway branch .           .'       var(--route-gap)
    'clients inbound gateway branch working     backup'  var(--route-height)
    / 362px 142px 378px 88px 238px minmax(0, 1fr);
  margin: 0;
}
.talk-slide .failover-flow .flow-node:is(.clients, .gateway) {
  align-self: center;
  min-height: 170px;
}
.talk-slide .failover-branch {
  position: relative;
  grid-area: branch;
}
.talk-slide .failover-branch::before,
.talk-slide .failover-branch::after,
.talk-slide .failover-flow .unavailable::before {
  position: absolute;
  content: '';
}
.talk-slide .failover-branch::before {
  inset: calc(50% - 1.5px) 0 auto 10px;
  height: 3px;
  background: var(--osd-accent);
}
.talk-slide .failover-branch::after {
  inset: 50% 0 calc(var(--route-height) / 2 - 1.5px) auto;
  border-right: 3px solid var(--osd-accent);
}
.talk-slide .failover-flow .unavailable {
  color: var(--route-unavailable);
}
.talk-slide .failover-flow .unavailable::before {
  top: calc(50% - 1.5px);
  right: 100%;
  height: calc((var(--route-height) + var(--route-gap)) / 2);
  border-right: 3px dashed currentColor;
}
.talk-slide .failover-flow :is(.unavailable, .working) .flow-arrow {
  left: -3px;
}
.talk-slide .failover-flow .unavailable .flow-arrow {
  border-top: 3px dashed currentColor;
  color: inherit;
  background: none;
}
.talk-slide .failover-flow .unavailable .flow-arrow::after {
  top: 0;
}
.talk-slide .flow-node {
  display: grid;
  align-content: center;
  gap: 12px;
  padding: 22px 24px;
  border: 2px solid var(--talk-line);
  border-radius: var(--osd-radius);
  background: var(--talk-fill);
  text-align: center;
}
.talk-slide .flow-node:is(.gateway, .request) {
  border-color: var(--osd-accent);
  background: #edf4fd;
}
.talk-slide .flow-node h3 {
  margin: 0;
  font-size: 40px;
  text-wrap: balance;
}
.talk-slide .flow-node p {
  color: var(--talk-muted);
  font-size: 32px;
  line-height: 1.24;
  text-wrap: balance;
}
.talk-slide .flow-link {
  position: relative;
  display: grid;
  place-items: center;
  color: var(--talk-muted);
  font-size: 30px;
  line-height: 1.12;
  text-align: center;
}
.talk-slide .flow-link.horizontal .flow-label {
  position: absolute;
  bottom: calc(50% + 15px);
}
.talk-slide .flow-link.vertical .flow-label {
  position: absolute;
  left: calc(50% + 24px);
}
.talk-slide .flow-arrow {
  position: absolute;
  color: var(--osd-accent);
  background: currentColor;
}
.talk-slide .flow-arrow::after {
  position: absolute;
  box-sizing: border-box;
  width: 16px;
  height: 16px;
  border-top: 3px solid currentColor;
  border-right: 3px solid currentColor;
  content: '';
}
.talk-slide .flow-arrow.points-right {
  inset: calc(50% - 1.5px) 10px auto;
  height: 3px;
}
.talk-slide .flow-arrow.points-right::after {
  top: 50%;
  right: 2px;
  transform: translateY(-50%) rotate(45deg);
}
.talk-slide .flow-arrow.points-up {
  inset-block: 10px;
  left: calc(50% - 1.5px);
  width: 3px;
}
.talk-slide .flow-arrow.points-up::after {
  top: 2px;
  left: 50%;
  transform: translateX(-50%) rotate(-45deg);
}
.talk-slide .keys-flow {
  display: grid;
  grid-template:
    'access inbound gateway outbound provider' 244px
    '.      .       secrets .        .'         96px
    '.      .       vault   .        .'        140px
    / 490px 156px 464px 170px minmax(0, 1fr);
  margin: 0;
}
.talk-slide .keys-actions {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 40px;
  margin: 38px 0 0;
}
.talk-slide .keys-actions > div {
  padding-top: 20px;
  border-top: 2px solid var(--talk-line);
}
.talk-slide .keys-actions dt {
  margin-bottom: 8px;
  font-size: 36px;
  font-weight: 700;
}
.talk-slide .keys-actions dd {
  margin: 0;
  color: var(--talk-muted);
  font-size: 32px;
}
.talk-slide .model-flow {
  --route-height: 204px;
  display: grid;
  grid-template:
    'request fork rules rules-link assigned' var(--route-height)
    'request fork .     .          .'        32px
    'request fork score score-link selected' var(--route-height)
    / 288px 154px 520px 132px minmax(0, 1fr);
  margin: 0;
}
.talk-slide .model-flow .request {
  align-self: center;
  min-height: 144px;
}
.talk-slide .model-fork {
  position: relative;
  grid-area: fork;
}
.talk-slide .model-fork::before,
.talk-slide .model-fork::after {
  position: absolute;
  background: var(--osd-accent);
  content: '';
}
.talk-slide .model-fork::before {
  inset: calc(50% - 1.5px) 50% auto 10px;
  height: 3px;
}
.talk-slide .model-fork::after {
  inset: calc(var(--route-height) / 2 - 1.5px) auto calc(var(--route-height) / 2 - 1.5px) calc(50% - 1.5px);
  width: 3px;
}
.talk-slide .model-fork .flow-arrow {
  left: calc(50% - 1.5px);
}
.talk-slide .model-fork .flow-arrow:first-child {
  top: calc(var(--route-height) / 2 - 1.5px);
}
.talk-slide .model-fork .flow-arrow:last-child {
  top: auto;
  bottom: calc(var(--route-height) / 2 - 1.5px);
}
.talk-slide .mcp-routing {
  --branch-gap: 158px;
  --branch-length: calc(var(--branch-gap) / 2 - 8px);
  --node-center: 35px;
  gap: var(--branch-gap);
}
.talk-slide .mcp-routing .routing-nodes,
.talk-slide .mcp-routing .routing-nodes li {
  position: relative;
}
.talk-slide .mcp-routing .routing-nodes li {
  box-sizing: border-box;
  height: calc(var(--node-center) * 2);
}
.talk-slide .mcp-routing .routing-nodes::after,
.talk-slide .mcp-routing .routing-nodes li::after,
.talk-slide .mcp-routing .routing-hub::after {
  position: absolute;
  background: var(--osd-accent);
  content: '';
}
.talk-slide .mcp-routing .routing-nodes::after {
  inset-block: calc(var(--node-center) - 1.5px);
  width: 3px;
}
.talk-slide .mcp-routing .mcp-clients .routing-nodes::after {
  left: calc(100% + var(--branch-gap) / 2);
}
.talk-slide .mcp-routing .mcp-services .routing-nodes::after {
  right: calc(100% + var(--branch-gap) / 2 - 3px);
}
.talk-slide .mcp-routing .routing-nodes li::after,
.talk-slide .mcp-routing .routing-hub::after {
  top: calc(50% - 1.5px);
  width: var(--branch-length);
  height: 3px;
}
.talk-slide .mcp-routing .mcp-clients li::after,
.talk-slide .mcp-routing .routing-hub::after {
  left: calc(100% + 10px);
}
.talk-slide .mcp-routing .mcp-services li::after {
  right: calc(100% + 10px);
}
.talk-slide .mcp-routing .mcp-services li::before {
  position: absolute;
  top: 50%;
  right: calc(100% + 12px);
  box-sizing: border-box;
  width: 16px;
  height: 16px;
  border-top: 3px solid var(--osd-accent);
  border-right: 3px solid var(--osd-accent);
  transform: translateY(-50%) rotate(45deg);
  content: '';
}
.talk-slide .mcp-routing .routing-hub {
  margin-top: 52px;
}
.talk-slide .mcp-routing .routing-hub .flow-arrow {
  right: calc(100% + 10px);
  left: auto;
  width: var(--branch-length);
}
.talk-slide .policy-rows {
  margin: 0;
}
.talk-slide .policy-rows > div {
  display: grid;
  grid-template-columns: minmax(0, 235px) minmax(0, 1fr);
  gap: 24px;
  padding: 18px 0;
  border-top: 2px solid var(--talk-line);
}
.talk-slide.masking {
  font-size: 36px;
}
.talk-slide.masking .talk-card {
  padding: 28px;
}
.talk-slide.masking .talk-callout a {
  color: var(--osd-accent);
  font-weight: 700;
}
.talk-slide .payment-diagram {
  display: block;
  width: 100%;
  height: auto;
}
.talk-slide .checklist {
  font-size: 37px;
}
.talk-slide .checklist > div {
  padding: 19px 0;
}
.talk-slide .open-source-project {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 410px;
  align-items: center;
  gap: 72px;
  box-sizing: border-box;
  min-height: 520px;
  padding: 56px 68px;
  border-radius: var(--osd-radius);
  background: var(--osd-accent);
  color: #fff;
}
.talk-slide .open-source-project h3 {
  margin-bottom: 30px;
  font-size: 88px;
}
.talk-slide .open-source-project a {
  color: inherit;
  text-decoration: none;
}
.talk-slide .open-source-project a:hover,
.talk-slide .open-source-project a:focus-visible {
  text-decoration: underline;
}
.talk-slide .open-source-project a span {
  font-size: 0.6em;
}
.talk-slide .open-source-project p {
  max-width: 930px;
  font-size: 42px;
}
.talk-slide .open-source-stat {
  padding-left: 52px;
  border-left: 2px solid rgb(255 255 255 / 35%);
}
.talk-slide .open-source-stat strong {
  display: block;
  margin-bottom: 12px;
  font-size: 74px;
  line-height: 1.08;
}
.talk-slide .open-source-stat p {
  font-size: 30px;
}
.talk-slide .why-message {
  max-width: 1530px;
  margin-bottom: 48px;
  font-family: var(--osd-font-display);
  font-size: 94px;
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.035em;
}
.talk-slide .kordon-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 48px;
  margin-bottom: 30px;
}
.talk-slide .kordon-brand {
  display: flex;
  align-items: center;
  gap: 18px;
  font-size: 46px;
  font-weight: 700;
}
.talk-slide .kordon-brand img {
  width: 56px;
  height: 56px;
}
.talk-slide .kordon-link {
  color: var(--osd-accent);
  font-size: 34px;
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 7px;
}
.talk-slide .kordon-reasons {
  font-size: 38px;
}
.talk-slide .kordon-reasons > div {
  padding: 22px 0;
}
`;

function Slide({ className, children }: { className: string; children: ReactNode }) {
  return (
    <section className={`ai-gate-slide ${className}`}>
      <style>{styles}</style>
      {children}
    </section>
  );
}

function Speaker() {
  return <p className="speaker"><strong>Иван Поддубный</strong>CTO Вебпрактик</p>;
}

function TitleEmoji({ children }: { children: string }) {
  return <span className="title-emoji" aria-hidden="true">{children}</span>;
}

const Cover: Page = () => (
  <Slide className="cover">
    <h1 className="cover-title">AI Gateway как фундамент построения корпоративного AI в любой компании</h1>
    <Speaker />
  </Slide>
);

const conferenceLogos = [
  { src: logoAgenticdevconf, alt: 'AgenticDevConf' },
  { src: logoAinativeconf, alt: 'AI Native Conf' },
  { src: logoTechleadconf, alt: 'TechLead Conf' },
  { src: logoCtoconf, alt: 'CTO Conf' },
  { src: logoPodlodkaCrew, alt: 'Podlodka Crew' },
  { src: logoTeamleadconf, alt: 'TeamLead Conf' },
  { src: logoAaaconf, alt: 'AAA Conf' },
  { src: logoPyhconf, alt: 'ПыхКонф' },
];

const About: Page = () => (
  <Slide className="about">
    <h2>Кто я</h2>
    <ul className="bio-list">
      <li>15+ лет в IT: fullstack → тимлид → CTO</li>
      <li>CTO в Вебпрактик, 150+ человек</li>
      <li>Программный комитет конференций:
        <div className="conference-logos">
          {conferenceLogos.map(logo => <img key={logo.alt} src={logo.src} alt={logo.alt} />)}
        </div>
      </li>
      <li>Помогаю в качестве организатора некоторым ростовским ИТ-сообществам</li>
      <li>1,5 года трансформирую SDLC-процессы:
        <ul>
          <li>100% adoption среди разработчиков ещё в 2025</li>
          <li><strong>Масштабирую</strong> сквозной SDD-процесс на все команды</li>
          <li><strong>Начинаю</strong> перестраивать процессы на сквозных инженеров</li>
        </ul>
      </li>
    </ul>
  </Slide>
);

const Company: Page = () => (
  <Slide className="company">
    <h2>Вебпрактик — <span className="accent">веб-интегратор</span><br />для корпораций</h2>
    <div className="client-logos">
      <img src={clients} alt="Логотипы клиентов Вебпрактик" />
    </div>
  </Slide>
);

const Products: Page = () => (
  <Slide className="products">
    <h2>Продуктовое направление <TitleEmoji>📦</TitleEmoji></h2>
    <div className="product-grid">
      <article className="product">
        <h3 className="product-heading">
          <img className="product-mark" src={kordonMark} alt="" />
          <span>Кордон <span className="product-ai">AI</span></span>
        </h3>
        <p>ИИ-шлюз в контуре компании: защита персональных данных и контроль расходов на модели</p>
      </article>
      <article className="product">
        <h3 className="product-heading">
          <img className="product-mark" src={artelMark} alt="" />
          <span>Артель <span className="product-ai">AI</span></span>
        </h3>
        <p>Сотрудники и ИИ-агенты ведут процессы компании на одной доске</p>
      </article>
      <article className="product">
        <h3 className="product-heading">
          <img className="talentmind-logo" src={talentmindLogo} alt="TalentMind" />
        </h3>
        <p>ИИ-оценка soft skills и совместимости кандидатов по записям интервью</p>
      </article>
    </div>
  </Slide>
);

const Agenda: Page = () => (
  <Slide className="talk-slide agenda">
    <h2>О чём поговорим <TitleEmoji>🧭</TitleEmoji></h2>
    <div className="agenda-body">
      <p className="agenda-focus">AI Gateway как класс продуктов</p>
      <p className="agenda-detail">Разберём несколько функций, которые встречаются в разных шлюзах.</p>
    </div>
  </Slide>
);

const RoutingBasics: Page = () => (
  <Slide className="talk-slide routing-basics">
    <p className="section-label">Базовые функции</p>
    <h2>Роутинг и учёт токенов <TitleEmoji>🔀</TitleEmoji></h2>
    <figure className="routing-diagram" aria-label="Маршруты от разных клиентов через AI Gateway к внешним моделям и моделям на собственных серверах">
      <svg className="routing-links" viewBox="0 0 1696 472" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M470 136H549 M470 220H549 M470 304H549 M470 388H549 M549 136V388 M549 236H628" />
        <path d="M616 227L628 236L616 245" />
        <path d="M1068 236H1147 M1147 106V418 M1147 106H1226 M1147 190H1226 M1147 334H1226 M1147 418H1226" />
        <path d="M1214 97L1226 106L1214 115 M1214 181L1226 190L1214 199 M1214 325L1226 334L1214 343 M1214 409L1226 418L1214 427" />
      </svg>
      <div>
        <h3>Клиенты</h3>
        <ul className="routing-nodes">
          <li>Корпоративный чат</li>
          <li>IDE и CLI</li>
          <li>Бизнес-сервис</li>
          <li>Агент</li>
        </ul>
      </div>
      <div className="routing-hub">
        <h3>AI Gateway</h3>
        <p>Направляет запрос к выбранной модели</p>
      </div>
      <div className="routing-destinations">
        <div>
          <h3>Внешние модели</h3>
          <ul className="routing-nodes">
            <li>Модель A</li>
            <li>Модель B</li>
          </ul>
        </div>
        <div>
          <h3>На собственных серверах</h3>
          <ul className="routing-nodes">
            <li>Модель C</li>
            <li>Модель D</li>
          </ul>
        </div>
      </div>
    </figure>
    <p className="talk-callout">По каждому вызову считаем вход, выход и использование кэша. Связываем расход с моделью, проектом и инициатором.</p>
  </Slide>
);

const Budgets: Page = () => (
  <Slide className="talk-slide budgets">
    <h2>Финансы и лимиты <TitleEmoji>💰</TitleEmoji></h2>
    <dl className="budget-points">
      <div>
        <dt>Расходы</dt>
        <dd>Применяем тариф к потреблению. Видим расходы команды, приложения и каждого агента.</dd>
      </div>
      <div>
        <dt>Бюджет</dt>
        <dd>Назначаем владельца и лимит на период. Разделяем бюджеты пилотов и рабочих сценариев.</dd>
      </div>
      <div>
        <dt>Ограничения</dt>
        <dd>Предупреждаем о пороге, ограничиваем частоту вызовов или останавливаем расход по правилу.</dd>
      </div>
    </dl>
    <p className="budget-takeaway">Для агента считаем стоимость выполненной задачи со всеми вызовами и повторами.</p>
  </Slide>
);

function FlowNode({ area, title, children }: { area: string; title: string; children?: ReactNode }) {
  return (
    <div className={`flow-node ${area}`} style={{ gridArea: area }}>
      <h3>{title}</h3>
      {children && <p>{children}</p>}
    </div>
  );
}

function FlowLink({ area, direction, children }: {
  area: string;
  direction: 'right' | 'up';
  children?: ReactNode;
}) {
  const orientation = direction === 'right' ? 'horizontal' : 'vertical';
  return (
    <div className={`flow-link ${orientation} ${area}`} style={{ gridArea: area }}>
      <span className={`flow-arrow points-${direction}`} aria-hidden="true" />
      {children && <span className="flow-label">{children}</span>}
    </div>
  );
}

const Failover: Page = () => (
  <Slide className="talk-slide failover">
    <h2>Ретраи и фейловер <TitleEmoji>🔁</TitleEmoji></h2>
    <figure className="failover-flow" aria-label="Шлюз направляет запрос клиентов на запасную модель, когда основная недоступна">
      <FlowNode area="clients" title="Клиенты">
        Пользователи, приложения и агенты
      </FlowNode>
      <FlowLink area="inbound" direction="right">Запрос</FlowLink>
      <FlowNode area="gateway" title="AI Gateway" />
      <div className="failover-branch" aria-hidden="true" />
      <FlowLink area="unavailable" direction="right">Недоступна</FlowLink>
      <FlowNode area="primary" title="Основная модель" />
      <FlowLink area="working" direction="right">Работает</FlowLink>
      <FlowNode area="backup" title="Запасная модель">
        Другой провайдер или локальная модель
      </FlowNode>
    </figure>
    <p className="talk-callout">При временном сбое повторяем запрос в пределах лимита попыток и общего таймаута.</p>
  </Slide>
);

const Keys: Page = () => (
  <Slide className="talk-slide keys">
    <h2>Управление ключами <TitleEmoji>🔑</TitleEmoji></h2>
    <figure className="keys-flow" aria-label="Путь запроса и ключа провайдера через AI Gateway">
      <FlowNode area="access" title="Отдельный доступ">
        Разрешённые модели и лимит для пользователя, приложения и агента
      </FlowNode>
      <FlowLink area="inbound" direction="right">Запрос</FlowLink>
      <FlowNode area="gateway" title="AI Gateway" />
      <FlowLink area="outbound" direction="right">Вызов</FlowLink>
      <FlowNode area="provider" title="Провайдер модели" />
      <FlowNode area="vault" title="Корпоративное хранилище секретов" />
      <FlowLink area="secrets" direction="up">Ключи API</FlowLink>
    </figure>
    <dl className="keys-actions">
      <div>
        <dt>Отзыв доступа</dt>
        <dd>При увольнении или инциденте отзываем конкретный доступ.</dd>
      </div>
      <div>
        <dt>Ротация ключей</dt>
        <dd>Ключи провайдеров меняем централизованно.</dd>
      </div>
    </dl>
  </Slide>
);

const Integrations: Page = () => (
  <Slide className="talk-slide integrations">
    <h2>SSO, логи и SIEM <TitleEmoji>📊</TitleEmoji></h2>
    <dl className="talk-facts">
      <div>
        <dt>SSO и группы</dt>
        <dd>Сотрудники входят через корпоративный аккаунт. Группы определяют доступ к моделям и правила для команд.</dd>
      </div>
      <div>
        <dt>Логи и метрики</dt>
        <dd>Связываем запрос, пользователя или сервис, модель, задержку, ошибки, стоимость и решение политики.</dd>
      </div>
      <div>
        <dt>SIEM</dt>
        <dd>Передаём события ИБ в корпоративный мониторинг. Состав и срок хранения журнала задаём отдельно.</dd>
      </div>
    </dl>
  </Slide>
);

const ModelRouting: Page = () => (
  <Slide className="talk-slide model-routing">
    <h2>Маршрутизация по сложности задачи <TitleEmoji>🎚️</TitleEmoji></h2>
    <figure className="model-flow" aria-label="Два способа выбрать модель для запроса">
      <FlowNode area="request" title="Запрос" />
      <div className="model-fork" aria-hidden="true">
        <span className="flow-arrow points-right" />
        <span className="flow-arrow points-right" />
      </div>
      <FlowNode area="rules" title="По правилам">
        Тип задачи, команда и класс данных
      </FlowNode>
      <FlowLink area="rules-link" direction="right" />
      <FlowNode area="assigned" title="Модель по правилу">
        Например, малая модель для извлечения простых полей
      </FlowNode>
      <FlowNode area="score" title="По оценке запроса">
        Маршрутизатор оценивает сложность
      </FlowNode>
      <FlowLink area="score-link" direction="right" />
      <FlowNode area="selected" title="Модель из разрешённого набора">
        Качество проверяем на своих задачах
      </FlowNode>
    </figure>
    <p className="talk-callout">Посреди длинной сессии учитываем кэш. Переход на модель с меньшим тарифом может увеличить стоимость всей задачи.</p>
  </Slide>
);

const HybridModels: Page = () => (
  <Slide className="talk-slide hybrid-models">
    <h2>Гибридный контур моделей <TitleEmoji>🔗</TitleEmoji></h2>
    <div className="talk-columns">
      <article className="talk-card">
        <h3>Внутри контура</h3>
        <p>Собственные мощности или управляемый закрытый сегмент. Здесь обрабатываем данные, для которых утверждён внутренний маршрут.</p>
      </article>
      <article className="talk-card">
        <h3>Внешние мощности</h3>
        <p>Доступные российские и зарубежные API, арендованные мощности. Подключаем для разрешённых задач, когда нужны другие модели или дополнительная ёмкость.</p>
      </article>
    </div>
    <p className="talk-callout">Класс данных определяет допустимые маршруты. Внутри этого набора выбираем по качеству, стоимости и доступной мощности.</p>
  </Slide>
);

const McpGateway: Page = () => (
  <Slide className="talk-slide mcp-gateway">
    <h2>MCP Gateway <TitleEmoji>🔌</TitleEmoji></h2>
    <figure className="routing-diagram mcp-routing" aria-label="Несколько клиентов вызывают инструменты разных сервисов через один MCP Gateway">
      <div className="mcp-clients">
        <h3>Клиенты</h3>
        <ul className="routing-nodes">
          <li>ИИ-агент</li>
          <li>IDE и CLI</li>
          <li>Корпоративный чат</li>
          <li>Бизнес-приложение</li>
        </ul>
      </div>
      <div className="routing-hub">
        <span className="flow-arrow points-right" aria-hidden="true" />
        <h3>MCP Gateway</h3>
        <p>Каталог инструментов<br />Права и журнал вызовов</p>
      </div>
      <div className="mcp-services">
        <h3>Сервисы через MCP</h3>
        <ul className="routing-nodes">
          <li>CRM</li>
          <li>Трекер задач</li>
          <li>База знаний</li>
          <li>Хранилище файлов</li>
        </ul>
      </div>
    </figure>
    <p className="talk-callout">AI Gateway обслуживает вызовы моделей. Оба шлюза могут входить в один продукт.</p>
  </Slide>
);

const Masking: Page = () => (
  <Slide className="talk-slide masking">
    <h2>Маскирование и классы данных <TitleEmoji>🔒</TitleEmoji></h2>
    <div className="talk-columns">
      <article className="talk-card">
        <h3>Пример политики</h3>
        <dl className="policy-rows">
          <div>
            <dt>ПДн в анкете</dt>
            <dd>Маскируем поля, которые можно скрыть без потери смысла запроса.</dd>
          </div>
          <div>
            <dt>Закрытые данные</dt>
            <dd>Направляем исходный запрос в разрешённую модель внутри контура.</dd>
          </div>
          <div>
            <dt>Запрет на обработку</dt>
            <dd>Блокируем запрос и фиксируем причину.</dd>
          </div>
        </dl>
      </article>
      <article className="talk-card">
        <h3>Что проверить на пилоте</h3>
        <ul>
          <li><strong>Смысл задачи.</strong> Если агенту нужны исходные ПДн, задаём исключение для конкретного агента и разрешённой модели.</li>
          <li><strong>Файлы.</strong> Проверяем поддерживаемые форматы и OCR. Неподдерживаемые файлы требуют отдельного правила.</li>
          <li><strong>Имена.</strong> В наших тестах были пропуски на русских и среднеазиатских именах.</li>
        </ul>
      </article>
    </div>
    <p className="talk-callout">
      Свой корпус дополняем открытым бенчмарком по 21 типу ПДн.{' '}
      <a href="https://huggingface.co/datasets/redmadrobot-rnd/pii_benchmark" target="_blank" rel="noreferrer">{''}<br />pii_benchmark от red_mad_robot</a>
    </p>
  </Slide>
);

const Guardrails: Page = () => (
  <Slide className="talk-slide guardrails">
    <h2>От чего защищают guardrails <TitleEmoji>🛡️</TitleEmoji></h2>
    <dl className="talk-facts">
      <div>
        <dt>Подмена инструкций</dt>
        <dd>Ищем признаки prompt injection и jailbreak в запросе, файлах и результатах поиска.</dd>
      </div>
      <div>
        <dt>Выдача закрытых данных</dt>
        <dd>Проверяем запрос и ответ на секреты и чувствительные сведения. Блокируем или преобразуем по политике.</dd>
      </div>
      <div>
        <dt>Запрещённое содержимое</dt>
        <dd>Модерируем темы и категории контента по правилам конкретного сценария.</dd>
      </div>
      <div>
        <dt>Некорректный ответ для системы</dt>
        <dd>Проверяем схему ответа и допустимые значения до передачи в приложение.</dd>
      </div>
    </dl>
  </Slide>
);

const Subscriptions: Page = () => (
  <Slide className="talk-slide subscriptions">
    <p className="section-label">Внедрение и выбор</p>
    <h2>Три пути финансирования AI в компании</h2>
    <img
      className="payment-diagram"
      src={paymentRoutes}
      alt="Для корпоративного API компания платит провайдеру по потреблению, а шлюз распределяет расходы по сценариям. Личную подписку оплачивает сотрудник с компенсацией от компании. Совместимый клиент может использовать корпоративный прокси с разрешения провайдера. При общем пуле приложения обращаются к подпискам через шлюз. Расходы могут снизиться, а без разрешения провайдера возможна блокировка."
    />
    <p className="talk-callout">Сравниваем полную стоимость с учётом компенсаций, квот, простоев и резервного API.</p>
  </Slide>
);

const TrafficCoverage: Page = () => (
  <Slide className="talk-slide traffic-coverage">
    <h2>Как направить трафик через шлюз <TitleEmoji>🚦</TitleEmoji></h2>
    <dl className="talk-facts">
      <div>
        <dt>Настройки клиента</dt>
        <dd>Задаём шлюз в поддерживаемых конфигурациях Codex и Claude Code. В среде вроде Orca можно задать параметры запуска нужных агентов.</dd>
      </div>
      <div>
        <dt>Агент на устройстве</dt>
        <dd>Управляемый прокси или endpoint-агент направляет трафик совместимых браузерных, десктопных и консольных приложений.</dd>
      </div>
      <div>
        <dt>Сетевые правила</dt>
        <dd>Ограничиваем прямые подключения к моделям. DNS-фильтрация дополняет правила исходящего трафика.</dd>
      </div>
    </dl>
    <p className="talk-callout">Для каждого рабочего клиента проверяем фактический маршрут запросов и доступность прямого подключения.</p>
  </Slide>
);

const Rollout: Page = () => (
  <Slide className="talk-slide rollout">
    <h2>Что проверить при внедрении <TitleEmoji>🧪</TitleEmoji></h2>
    <div className="talk-columns">
      <article className="talk-card">
        <h3>У кого какие решения</h3>
        <ul>
          <li><strong>ИТ</strong> — интеграции, обновления и доступность.</li>
          <li><strong>ИБ</strong> — классы данных, маршруты и исключения.</li>
          <li><strong>Финансы</strong> — бюджеты и распределение расходов.</li>
          <li><strong>Владелец сценария</strong> — критерии качества.</li>
        </ul>
      </article>
      <article className="talk-card">
        <h3>Что прогоняем на пилоте</h3>
        <ul>
          <li>Запросы из реального клиента, включая файлы и вызовы инструментов.</li>
          <li>Исчерпание лимита, недоступность модели и отказ самого шлюза.</li>
          <li>Качество ответа, задержку и стоимость задачи до и после подключения.</li>
        </ul>
      </article>
    </div>
  </Slide>
);

const GatewayChecklist: Page = () => (
  <Slide className="talk-slide gateway-checklist">
    <h2>Чек-лист выбора шлюза <TitleEmoji>✅</TitleEmoji></h2>
    <dl className="talk-facts checklist">
      <div><dt>Модели и клиенты</dt><dd>Подключаются ваши модели, нативные клиенты и подписки?</dd></div>
      <div><dt>Деньги и надёжность</dt><dd>Видны расходы и лимит агента? Работает фейловер?</dd></div>
      <div><dt>Доступ</dt><dd>Работают SSO, отзыв доступа и аудит MCP-вызовов?</dd></div>
      <div><dt>Данные и защита</dt><dd>Проходят тесты на маскирование имён, файлов и проверку ответов?</dd></div>
      <div><dt>Эксплуатация</dt><dd>Проверены экспорт в SIEM и восстановление после сбоя?</dd></div>
    </dl>
    <p className="talk-callout">Отметьте, что уже есть в продукте, что потребует интеграции и что придётся доработать.</p>
  </Slide>
);

const LiteLLM: Page = () => (
  <Slide className="talk-slide open-source">
    <h2>Пример open-source шлюза</h2>
    <article className="open-source-project">
      <div>
        <h3>
          <a href="https://github.com/BerriAI/litellm" target="_blank" rel="noreferrer">
            LiteLLM Proxy <span aria-hidden="true">↗</span>
          </a>
        </h3>
        <p>Единый API для разных провайдеров. Маршрутизация, лимиты и учёт расходов.</p>
      </div>
      <div className="open-source-stat">
        <strong>64,7 тыс.</strong>
        <p>звёзд на GitHub<br />на 8 декабря 2026 года</p>
      </div>
    </article>
  </Slide>
);

const WhyGateway: Page = () => (
  <Slide className="talk-slide why-gateway">
    <h2>Зачем нужен AI Gateway <TitleEmoji>🎯</TitleEmoji></h2>
    <p className="why-message">Подключать новые AI-сценарии по правилам компании</p>
    <div className="talk-columns three">
      <article className="talk-card">
        <h3>Подключение команд</h3>
        <p>Новые приложения получают доступ к разрешённым моделям и инструментам.</p>
      </article>
      <article className="talk-card">
        <h3>Управление</h3>
        <p>ИБ обновляет правила работы с данными, финансы видят расходы по сценариям.</p>
      </article>
      <article className="talk-card">
        <h3>Эксплуатация</h3>
        <p>ИТ меняет маршруты, резервные модели и ключи в одном сервисе.</p>
      </article>
    </div>
  </Slide>
);

const Closing: Page = () => (
  <Slide className="closing">
    <div>
      <h2>Спасибо!</h2>
      <Speaker />
    </div>
    <figure className="telegram">
      <a href="https://t.me/techlead_stream" target="_blank" rel="noreferrer">
        <img src={qrTelegram} alt="QR-код Telegram-канала @techlead_stream" />
      </a>
      <figcaption>Мой Telegram-канал</figcaption>
    </figure>
  </Slide>
);

const Kordon: Page = () => (
  <Slide className="talk-slide kordon">
    <div className="kordon-header">
      <div className="kordon-brand">
        <img src={kordonMark} alt="" />
        <p>Кордон <span className="product-ai">AI</span></p>
      </div>
      <a className="kordon-link" href="https://kordonai.ru/" target="_blank" rel="noreferrer">kordonai.ru</a>
    </div>
    <h2>Почему мы сделали свой шлюз</h2>
    <dl className="talk-facts kordon-reasons">
      <div>
        <dt>Гвардрейлы</dt>
        <dd>Поддержка русского языка слабая. Дообучали модели.</dd>
      </div>
      <div>
        <dt>Пейволлы</dt>
        <dd>Многие нужные функции в OpenSource требовали платной лицензии.</dd>
      </div>
      <div>
        <dt>Управление и FinOps</dt>
        <dd>Не хватало гибкости в SSO и управлении пользователями, правил по классам данных и контроля расходов.</dd>
      </div>
      <div>
        <dt>Гибридная оплата</dt>
        <dd>Клиентам нужны были схемы с оплатой за вызовы API, подписками и прокси для личных агентов.</dd>
      </div>
      <div>
        <dt>Производительность</dt>
        <dd>Пропускной способности версии LiteLLM на Python нам не хватало. Свой шлюз написали на Go.</dd>
      </div>
    </dl>
  </Slide>
);

export const meta: SlideMeta = {
  title: 'AI Gateway как фундамент построения корпоративного AI в любой компании',
  createdAt: '2026-12-08T11:18:23.768Z',
};

export const notes: (string | undefined)[] = [
  'Начать с одного запроса к модели и по ходу доклада добавлять к этому маршруту функции, которые нужны компании. В конце вернуться к вопросу, зачем их собирать в одном слое.',
  'Представиться: Иван Поддубный, 15+ лет в IT, путь от fullstack через тимлида до CTO Вебпрактик. В компании 150+ человек. Рассказать об участии в программных комитетах и ростовских ИТ-сообществах. Последние 1,5 года трансформирую SDLC: 100% adoption среди разработчиков ещё в 2025, масштабирую сквозной SDD и начинаю переход к сквозным инженерам.',
  'Вебпрактик — веб-интегратор для корпораций. Показать клиентов на слайде.',
  'Коротко представить продуктовые направления: Кордон AI — ИИ-шлюз в контуре компании, Артель AI — сотрудники и агенты на одной доске, TalentMind — оценка soft skills и совместимости по интервью.',
  'Представить AI Gateway как класс продуктов. Разобрать несколько возможностей, которые встречаются в разных шлюзах. Начать с приложения, которое вызывает модель. Затем добавить бюджеты, устойчивость и контроль, а в конце показать, как подключить сотрудников и их инструменты.',
  `Представим помощника поддержки, который готовит черновик ответа. Приложение обращается к одному адресу, а шлюз выбирает заранее настроенный маршрут к модели. Из показателей использования провайдера берём входные, выходные и кэшированные токены, если они доступны. По одному обращению может быть несколько вызовов. Общий идентификатор связывает их с задачей, сервисом или пользователем.
https://www.youtube.com/watch?v=MYPLpkENs7A&t=102s`,
  'Если внутренней мощности не хватает в пик или внутри нет подходящей модели, часть разрешённой нагрузки идёт через внешний API или на арендуемую инфраструктуру. Критерий внутреннего контура — согласованная граница обработки и доступа, включая сетевую изоляцию и место хранения. При отказе локальной модели класс данных продолжает действовать.',
  'В нормальном сценарии приложение хранит только собственный доступ к шлюзу, а провайдерские ключи берутся на стороне шлюза из хранилища секретов. При отзыве ключа команды остальная компания продолжает работать. Централизованный шлюз сам становится важным местом для изоляции секретов, аудита и безопасных обновлений.',
  'Повторы увеличивают задержку и расход, поэтому ограничиваем количество попыток и время. При переключении проверяем, разрешён ли резерв для данного класса данных и поддерживает ли он нужный формат, инструменты и контекст. Если подходящего резерва нет, возвращаем ошибку приложению. Все попытки и причину переключения записываем в журнал. Если уже началась потоковая выдача, поведение клиента проверяем отдельно.',
  'Показать, как один агент может потратить бюджет за счёт цепочки вызовов, даже если отдельно каждый запрос стоит мало. Сравнить стоимость по меткам шлюза со счётом провайдера. Уточнить заранее, какой порог предупреждает владельца, какой замедляет поток и какое ограничение останавливает выполнение.',
  `Для первого маршрута достаточно понятных правил. Для выбора по сложности тестируем маршрутизатор на своих задачах и сравниваем качество, задержку и стоимость результата. Для длинного диалога дополнительно сравниваем цену чтения уже кэшированного контекста и стоимость повторной обработки истории новой моделью. При переключении резерв должен оставаться в допустимом наборе.
https://arxiv.org/abs/2406.18665
https://www.youtube.com/watch?v=MYPLpkENs7A&t=392s
https://platform.claude.com/docs/en/build-with-claude/prompt-caching`,
  `Вызов модели и вызов инструмента можно показать на примере помощника поддержки. Модель готовит черновик. Отдельный MCP-вызов читает тикет из системы, а право отправки ответа выдаётся отдельно. У шлюза моделей и MCP-шлюза может быть общий интерфейс администрирования. Для охвата регистрируем разрешённые MCP-серверы и направляем к ним клиентов через управляемую точку входа. На стороне CRM продолжают действовать права пользователя и сервиса.
https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/governance?view=foundry`,
  `Политика связывает класс данных и сценарий с действием. Маскируем заменимые поля, отправляем исходный запрос на согласованный закрытый маршрут или блокируем его. Когда ФИО и другие ПДн нужны для самой задачи, оформляем исключение адресно для агента, данных и модели. По файлам прогоняем офисные форматы, таблицы и сканы, включая путь текста после извлечения и OCR. В наших проверках детекторы из коробки пропускали часть русских и среднеазиатских имён. На пилоте нужен свой набор ФИО в разных падежах и транслитерациях, чтобы сравнить пропуски и ложные срабатывания. Для общей проверки используем открытый pii_benchmark от red_mad_robot. В нём 2 841 предложение с разметкой 21 типа ПДн. Затем выбираем настройку, дообучение или готовый детектор.
https://huggingface.co/datasets/redmadrobot-rnd/pii_benchmark
https://github.com/microsoft/presidio`,
  `Показать проверки на входе и на выходе. Подмена инструкций приходит напрямую или через полученный документ, сайт либо ответ инструмента. Детектор помечает подозрительный запрос, а настроенная политика блокирует или отправляет его на проверку. Выход фильтруем по классу данных и схеме. Для действий в системах отдельно ограничиваем доступные операции и требуем подтверждение там, где последствия существенны. На тестах измеряем как пропуски, так и ложные блокировки.
https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html`,
  `Различить личную подписку сотрудника, стоимость которой компания компенсирует, и подмену корпоративного API общим пулом подписок. Совместимость прокси и разрешение поставщика проверяются для конкретного продукта и плана. Например, Anthropic описывает отдельные правила для входа пользователя в нативный Claude Code и для стороннего сервиса, маршрутизирующего запросы на подписочных учётных данных. При сравнении экономии учитываем фактический объём задач, резервы, поддержку и устойчивость доступа.
https://code.claude.com/docs/en/legal-and-compliance
https://kordonai.ru/start`,
  `Показать три уровня. Клиенту можно выдать управляемые параметры шлюза. Среда запуска вроде Orca задаёт параметры для поддерживаемых агентов, сетевой маршрут при этом определяется настройками конкретного клиента. Для других приложений сначала проверяем совместимость с управляемым прокси или endpoint-агентом. Чтобы ограничить прямой выход, используем управляемый DNS вместе с правилами исходящего трафика. На пилоте проверяем исходящие вызовы браузера, десктопного клиента, CLI и SDK.
https://learn.chatgpt.com/docs/enterprise/connect-to-a-gateway
https://code.claude.com/docs/en/llm-gateway
https://orca.dev/docs/settings`,
  'На одном процессе зафиксировать, кто меняет политики, кто держит дежурство, кто видит бюджет и кто принимает результат. На техническом пилоте воспроизвести ошибки и задержки, испытать резерв шлюза и разрешённые маршруты. Перед подключением следующей команды пройти процедуру выпуска доступа, отзыва прав и изменения лимитов.',
  `Попросить показать полный путь от входа сотрудника и назначения группы до записи события в SIEM. Проверить, действует ли SSO только в панели администратора или также в рабочих клиентах. В базовых и коммерческих редакциях пакеты интеграций могут различаться. В логах прежде всего нужны атрибуты запроса и решение политики. Сохранение самого текста зависит от класса данных и правил хранения.
https://docs.litellm.ai/docs/proxy/admin_ui_sso
https://code.claude.com/docs/en/llm-gateway`,
  `На примере LiteLLM Proxy показать, как в одном шлюзе работают общий API, маршрутизация, лимиты и учёт расходов. Его можно развернуть самостоятельно.
https://github.com/BerriAI/litellm`,
  'Вернуться к первому запросу и представить, что таких потоков уже несколько. Когда каждой команде нужны свои модели, бюджеты и правила работы с данными, общий сервис позволяет применять их последовательно и подключать новые сценарии без повторной сборки ключей, учёта и резервов.',
  'Привести пример клиентского сценария, в котором нужно сочетать API, подписки и прокси для личных агентов.',
  'Поблагодарить аудиторию, предложить задать вопросы и показать QR-код Telegram-канала.',
];

export default [
  Cover,
  About,
  Company,
  Products,
  Agenda,
  RoutingBasics,
  HybridModels,
  Keys,
  Failover,
  Budgets,
  ModelRouting,
  McpGateway,
  Masking,
  Guardrails,
  Subscriptions,
  TrafficCoverage,
  Rollout,
  Integrations,
  LiteLLM,
  WhyGateway,
  Kordon,
  Closing,
] satisfies Page[];
