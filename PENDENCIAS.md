# Pendências para lançar — life.intelligence
(atualizado em 08/12/2026)  Legenda: FEITO / EU (Claude) / VOCÊ (Felipe)

## Pronto
- FEITO Login, dados por usuário, regras do Firestore, sync, PWA e ícones
- FEITO Planos Essencial/Pro, teste de 7 dias, bloqueio de recursos, coleção assinaturas, ATIVACAO.md
- FEITO Termos de Uso e Política de Privacidade (modelo)
- FEITO Fale conosco no app (Config) -> coleção mensagens no Firestore (você lê no Console)

## 1. Gateway de pagamento (VOCÊ decide, EU conecto)
Recomendação para começar: Kiwify (aceita CPF, assinatura recorrente, Pix e cartão, webhook).
Líquido por cobrança, com as taxas publicadas em 2026 (conferir no site de cada um antes de fechar):

| Plano | Preço | Kiwify 8,99% + R$2,49 | Stripe 3,99% + R$0,39 |
|---|---|---|---|
| Mensal | R$19,90 | R$15,62 (taxa 21,5%) | R$18,72 (5,9%) |
| Trimestral | R$49,90 | R$42,92 (14%) | R$47,52 (4,8%) |
| Anual | R$159,90 | R$143,04 (10,5%) | R$153,13 (4,2%) |

Leitura: a taxa fixa pesa no mensal. Destaque o anual e o trimestral. Stripe é bem mais barato, mas exige CNPJ (MEI serve) e um servidor (Cloud Functions, plano Blaze) para liberar o Pro sozinho. Alternativas mais baratas para cotar: Cakto, Lastlink, Ticto, Kirvano.
- Reembolso de 7 dias vale para QUALQUER venda online no Brasil (CDC art. 49). Não é diferencial de plataforma.
- Passos: criar conta -> criar 3 produtos de assinatura (19,90 / 49,90 / 159,90) -> me enviar os 3 links -> EU coloco em PAGAMENTO no index.html.
- Ativação: manual (ATIVACAO.md). Automática: webhook da plataforma -> Cloud Function -> grava em assinaturas (requer Blaze).

## 2. Domínio próprio (VOCÊ compra, EU configuro)
- Comprar no Registro.br (.com.br, cerca de R$40/ano) ou similar.
- EU: configurar o domínio no GitHub Pages (Settings > Pages > Custom domain + arquivo CNAME), ativar HTTPS e adicionar o domínio em Firebase > Authentication > Domínios autorizados.
- VOCÊ: no site do registro, apontar o DNS (CNAME para felipearanteszzz-collab.github.io); eu passo os valores exatos.

## 3. Jurídico (VOCÊ)
- Revisar Termos e Privacidade com um advogado (menores de idade, LGPD).
- Abrir MEI (CNPJ) quando começar a faturar; necessário para Stripe e para emitir nota.

## 4. Produto antes de cobrar (EU)
- Onboarding de 3 telas (objetivo, primeiro hábito, renda).
- Eventos simples de uso (hábito marcado, dias ativos) para medir retenção.

## 5. Validação (VOCÊ + EU)
- Convidar 10 a 20 jovens para 7 dias de teste, coletar feedback pelo Fale conosco.

## 6. Lojas de aplicativo (depois da validação)
- Capacitor (EU), conta Apple (~US$99/ano) e Google (~US$25 uma vez).
- Atenção: nas lojas, assinatura de conteúdo digital dentro do app costuma exigir a cobrança da própria loja (comissão de 15% a 30%). Conferir as regras vigentes antes de decidir vender dentro do app.

## 7. Notificações push reais (depois)
- Exige servidor (Firebase Cloud Messaging). No iPhone só com o app instalado na tela inicial.
