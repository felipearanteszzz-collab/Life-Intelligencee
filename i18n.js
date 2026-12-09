/* life.intelligence — idiomas (pt · en · es · fr · it)
Traduz a interface em tempo real a partir do texto em português. Chave = texto original.
Ordem de cada linha: [pt, en, es, fr, it]. Faltando uma língua, cai para en; faltando tudo, mostra o original. */
(function () {
'use strict';
var LANGS = { pt: 'Português', en: 'English', es: 'Español', fr: 'Français', it: 'Italiano' };
var IDX = { en: 1, es: 2, fr: 3, it: 4 };
var D = [
['Início', 'Home', 'Inicio', 'Accueil', 'Home'],
['Agenda', 'Agenda', 'Agenda', 'Agenda', 'Agenda'],
['Evolução', 'Growth', 'Evolución', 'Évolution', 'Evoluzione'],
['Finanças', 'Finance', 'Finanzas', 'Finances', 'Finanze'],
['Despesas', 'Expenses', 'Gastos', 'Dépenses', 'Spese'],
['Despesa', 'Expense', 'Gasto', 'Dépense', 'Spesa'],
['Dívidas', 'Debts', 'Deudas', 'Dettes', 'Debiti'],
['Dívida', 'Debt', 'Deuda', 'Dette', 'Debito'],
['Treino', 'Workout', 'Entreno', 'Entraînement', 'Allenamento'],
['Reuniões', 'Meetings', 'Reuniones', 'Réunions', 'Riunioni'],
['Lembretes', 'Reminders', 'Recordatorios', 'Rappels', 'Promemoria'],
['Lembrete', 'Reminder', 'Recordatorio', 'Rappel', 'Promemoria'],
['Rotina', 'Routine', 'Rutina', 'Routine', 'Routine'],
['Diário', 'Journal', 'Diario', 'Journal', 'Diario'],
['Notas', 'Notes', 'Notas', 'Notes', 'Note'],
['Bancos', 'Banks', 'Bancos', 'Banques', 'Banche'],
['Banco', 'Bank', 'Banco', 'Banque', 'Banca'],
['Planos', 'Plans', 'Planes', 'Forfaits', 'Piani'],
['Config', 'Settings', 'Ajustes', 'Réglages', 'Impostazioni'],
['Configurações', 'Settings', 'Configuración', 'Paramètres', 'Impostazioni'],
['Configurações & Backup', 'Settings & Backup', 'Ajustes y copia de seguridad', 'Paramètres et sauvegarde', 'Impostazioni e backup'],
['Backup', 'Backup', 'Copia', 'Sauvegarde', 'Backup'],
['Backup agora', 'Back up now', 'Copiar ahora', 'Sauvegarder', 'Esegui backup'],
['Backup Manual (Recomendado)', 'Manual backup (recommended)', 'Copia manual (recomendado)', 'Sauvegarde manuelle (recommandé)', 'Backup manuale (consigliato)'],
['Exportar Backup', 'Export backup', 'Exportar copia', 'Exporter la sauvegarde', 'Esporta backup'],
['Restaurar Backup', 'Restore backup', 'Restaurar copia', 'Restaurer la sauvegarde', 'Ripristina backup'],
['Você ainda não fez nenhum backup!', 'You haven\'t made any backup yet!', '¡Aún no has hecho ninguna copia!', 'Vous n\'avez encore fait aucune sauvegarde !', 'Non hai ancora fatto nessun backup!'],
['Exporte seus dados como arquivo', 'Export your data as a file', 'Exporta tus datos como archivo', 'Exportez vos données en fichier', 'Esporta i tuoi dati come file'],
['Apaga todos os seus dados permanentemente. Faça um backup antes!', 'Permanently deletes all your data. Make a backup first!', 'Borra todos tus datos para siempre. ¡Haz una copia antes!', 'Supprime définitivement toutes vos données. Faites d\'abord une sauvegarde !', 'Elimina definitivamente tutti i tuoi dati. Fai prima un backup!'],
['Apagar tudo', 'Delete everything', 'Borrar todo', 'Tout effacer', 'Cancella tutto'],
['Zona de Perigo', 'Danger zone', 'Zona de peligro', 'Zone de danger', 'Zona di pericolo'],
['Sair', 'Sign out', 'Salir', 'Se déconnecter', 'Esci'],
['Entrar', 'Sign in', 'Entrar', 'Se connecter', 'Accedi'],
['Criar conta', 'Create account', 'Crear cuenta', 'Créer un compte', 'Crea account'],
['Criar conta grátis', 'Create free account', 'Crear cuenta gratis', 'Créer un compte gratuit', 'Crea account gratuito'],
['Continuar com Google', 'Continue with Google', 'Continuar con Google', 'Continuer avec Google', 'Continua con Google'],
['ou', 'or', 'o', 'ou', 'o'],
['Senha', 'Password', 'Contraseña', 'Mot de passe', 'Password'],
['Email', 'Email', 'Correo', 'E-mail', 'Email'],
['Seu nome', 'Your name', 'Tu nombre', 'Votre nom', 'Il tuo nome'],
['mínimo 6 caracteres', 'minimum 6 characters', 'mínimo 6 caracteres', '6 caractères minimum', 'minimo 6 caratteri'],
['seu@email.com', 'you@email.com', 'tu@correo.com', 'vous@email.com', 'tu@email.com'],
['Esqueci minha senha', 'Forgot my password', 'Olvidé mi contraseña', 'Mot de passe oublié', 'Ho dimenticato la password'],
['Sua vida organizada em um só lugar', 'Your life organized in one place', 'Tu vida organizada en un solo lugar', 'Votre vie organisée en un seul endroit', 'La tua vita organizzata in un unico posto'],
['Li e aceito os', 'I have read and accept the', 'He leído y acepto los', 'J\'ai lu et j\'accepte les', 'Ho letto e accetto i'],
['e a', 'and the', 'y la', 'et la', 'e la'],
['Termos de Uso', 'Terms of Use', 'Términos de uso', 'Conditions d\'utilisation', 'Termini di utilizzo'],
['Termos', 'Terms', 'Términos', 'Conditions', 'Termini'],
['Política de Privacidade', 'Privacy Policy', 'Política de privacidad', 'Politique de confidentialité', 'Informativa sulla privacy'],
['Privacidade', 'Privacy', 'Privacidad', 'Confidentialité', 'Privacy'],
['Ao continuar com o Google, você aceita os', 'By continuing with Google, you accept the', 'Al continuar con Google, aceptas los', 'En continuant avec Google, vous acceptez les', 'Continuando con Google, accetti i'],
['Tenho 18 anos ou mais, ou tenho autorização do meu responsável.', 'I am 18 or older, or I have my guardian\'s permission.', 'Tengo 18 años o más, o tengo autorización de mi tutor.', 'J\'ai 18 ans ou plus, ou l\'autorisation de mon responsable.', 'Ho 18 anni o più, o ho l\'autorizzazione del mio tutore.'],
['Cancelar', 'Cancel', 'Cancelar', 'Annuler', 'Annulla'],
['Salvar', 'Save', 'Guardar', 'Enregistrer', 'Salva'],
['Adicionar', 'Add', 'Añadir', 'Ajouter', 'Aggiungi'],
['Editar', 'Edit', 'Editar', 'Modifier', 'Modifica'],
['Excluir', 'Delete', 'Eliminar', 'Supprimer', 'Elimina'],
['Deletar', 'Delete', 'Eliminar', 'Supprimer', 'Elimina'],
['Fechar', 'Close', 'Cerrar', 'Fermer', 'Chiudi'],
['Enviar', 'Send', 'Enviar', 'Envoyer', 'Invia'],
['Definir', 'Set', 'Definir', 'Définir', 'Imposta'],
['Atualizar', 'Update', 'Actualizar', 'Mettre à jour', 'Aggiorna'],
['Começar →', 'Start →', 'Empezar →', 'Commencer →', 'Inizia →'],
['Pular por agora', 'Skip for now', 'Omitir por ahora', 'Passer pour l\'instant', 'Salta per ora'],
['Confirmar', 'Confirm', 'Confirmar', 'Confirmer', 'Conferma'],
['Em breve', 'Coming soon', 'Próximamente', 'Bientôt', 'Presto'],
['Todas', 'All', 'Todas', 'Toutes', 'Tutte'],
['Hoje', 'Today', 'Hoy', 'Aujourd\'hui', 'Oggi'],
['Semana', 'Week', 'Semana', 'Semaine', 'Settimana'],
['Quadro', 'Board', 'Tablero', 'Tableau', 'Bacheca'],
['Modelos', 'Templates', 'Plantillas', 'Modèles', 'Modelli'],
['Bloco', 'Block', 'Bloque', 'Bloc', 'Blocco'],
['Tarefa', 'Task', 'Tarea', 'Tâche', 'Attività'],
['Exercício', 'Exercise', 'Ejercicio', 'Exercice', 'Esercizio'],
['Lançamento', 'Entry', 'Movimiento', 'Opération', 'Movimento'],
['Reunião', 'Meeting', 'Reunión', 'Réunion', 'Riunione'],
['Nova Dívida', 'New debt', 'Nueva deuda', 'Nouvelle dette', 'Nuovo debito'],
['Nova Entrada', 'New entry', 'Nueva entrada', 'Nouvelle entrée', 'Nuova voce'],
['Nova Nota', 'New note', 'Nueva nota', 'Nouvelle note', 'Nuova nota'],
['Nova Reunião', 'New meeting', 'Nueva reunión', 'Nouvelle réunion', 'Nuova riunione'],
['Adicionar Banco', 'Add bank', 'Añadir banco', 'Ajouter une banque', 'Aggiungi banca'],
['Adicionar Exercício', 'Add exercise', 'Añadir ejercicio', 'Ajouter un exercice', 'Aggiungi esercizio'],
['Adicionar Banco / Conta', 'Add bank / account', 'Añadir banco / cuenta', 'Ajouter banque / compte', 'Aggiungi banca / conto'],
['Nova Reunião / Compromisso', 'New meeting / appointment', 'Nueva reunión / compromiso', 'Nouvelle réunion / rendez-vous', 'Nuova riunione / impegno'],
['Nova Tarefa de Rotina', 'New routine task', 'Nueva tarea de rutina', 'Nouvelle tâche de routine', 'Nuova attività di routine'],
['Nova despesa mensal', 'New monthly expense', 'Nuevo gasto mensual', 'Nouvelle dépense mensuelle', 'Nuova spesa mensile'],
['Novo Lançamento', 'New entry', 'Nuevo movimiento', 'Nouvelle opération', 'Nuovo movimento'],
['Novo Lembrete', 'New reminder', 'Nuevo recordatorio', 'Nouveau rappel', 'Nuovo promemoria'],
['Novo bloco', 'New block', 'Nuevo bloque', 'Nouveau bloc', 'Nuovo blocco'],
['Editar bloco', 'Edit block', 'Editar bloque', 'Modifier le bloc', 'Modifica blocco'],
['Cadastrar Dívida', 'Add debt', 'Registrar deuda', 'Enregistrer la dette', 'Registra debito'],
['Salvar entrada', 'Save entry', 'Guardar entrada', 'Enregistrer l\'entrée', 'Salva voce'],
['Salvar revisão', 'Save review', 'Guardar revisión', 'Enregistrer le bilan', 'Salva revisione'],
['Bom dia', 'Good morning', 'Buenos días', 'Bonjour', 'Buongiorno'],
['Boa tarde', 'Good afternoon', 'Buenas tardes', 'Bon après-midi', 'Buon pomeriggio'],
['Boa noite', 'Good evening', 'Buenas noches', 'Bonsoir', 'Buonasera'],
['Salário Bruto', 'Gross income', 'Ingreso bruto', 'Revenu brut', 'Reddito lordo'],
['Disponível', 'Available', 'Disponible', 'Disponible', 'Disponibile'],
['Dívidas/mês', 'Debts/month', 'Deudas/mes', 'Dettes/mois', 'Debiti/mese'],
['Dívidas/Mês', 'Debts/month', 'Deudas/mes', 'Dettes/mois', 'Debiti/mese'],
['Uso livre', 'Free to use', 'Libre', 'Libre', 'Libero'],
['Uso Fruto', 'Free to use', 'Libre', 'Libre', 'Libero'],
['mensal - toque para editar', 'monthly - tap to edit', 'mensual - toca para editar', 'mensuel - touchez pour modifier', 'mensile - tocca per modificare'],
['toque para editar', 'tap to edit', 'toca para editar', 'touchez pour modifier', 'tocca per modificare'],
['salário', 'income', 'ingreso', 'revenu', 'reddito'],
['salário mensal atual', 'current monthly income', 'ingreso mensual actual', 'revenu mensuel actuel', 'reddito mensile attuale'],
['Distribuição do Salário', 'Income breakdown', 'Distribución del ingreso', 'Répartition du revenu', 'Distribuzione del reddito'],
['Progresso das Metas', 'Goals progress', 'Progreso de metas', 'Progression des objectifs', 'Progresso degli obiettivi'],
['Emergência', 'Emergency', 'Emergencia', 'Urgence', 'Emergenza'],
['Reserva', 'Savings', 'Reserva', 'Réserve', 'Riserva'],
['Sugestão', 'Suggestion', 'Sugerencia', 'Suggestion', 'Suggerimento'],
['Configure sua renda mensal para ver as metas.', 'Set your monthly income to see your goals.', 'Configura tu ingreso mensual para ver las metas.', 'Définissez votre revenu mensuel pour voir vos objectifs.', 'Imposta il reddito mensile per vedere gli obiettivi.'],
['Configure sua renda para ver a distribuição.', 'Set your income to see the breakdown.', 'Configura tu ingreso para ver la distribución.', 'Définissez votre revenu pour voir la répartition.', 'Imposta il reddito per vedere la distribuzione.'],
['Qual é sua renda mensal?', 'What is your monthly income?', '¿Cuál es tu ingreso mensual?', 'Quel est votre revenu mensuel ?', 'Qual è il tuo reddito mensile?'],
['Informe sua renda mensal líquida (o que cai na conta):', 'Enter your net monthly income (what lands in your account):', 'Indica tu ingreso mensual neto (lo que llega a tu cuenta):', 'Indiquez votre revenu mensuel net (ce qui arrive sur votre compte) :', 'Inserisci il reddito mensile netto (quello che arriva sul conto):'],
['Para calcular distribuição do seu dinheiro, metas e alertas financeiros com precisão.', 'To calculate your money breakdown, goals and financial alerts accurately.', 'Para calcular con precisión la distribución de tu dinero, metas y alertas.', 'Pour calculer avec précision la répartition de votre argent, vos objectifs et alertes.', 'Per calcolare con precisione distribuzione, obiettivi e avvisi finanziari.'],
['Pode atualizar quando quiser em Configurações', 'You can update it anytime in Settings', 'Puedes actualizarlo cuando quieras en Configuración', 'Vous pouvez le modifier à tout moment dans Paramètres', 'Puoi aggiornarlo quando vuoi in Impostazioni'],
['Defina sua renda mensal em', 'Set your monthly income in', 'Define tu ingreso mensual en', 'Définissez votre revenu mensuel dans', 'Imposta il reddito mensile in'],
['para ver os cálculos financeiros. Clique aqui →', 'to see the financial calculations. Click here →', 'para ver los cálculos financieros. Haz clic aquí →', 'pour voir les calculs financiers. Cliquez ici →', 'per vedere i calcoli finanziari. Clicca qui →'],
['Renda Mensal', 'Monthly income', 'Ingreso mensual', 'Revenu mensuel', 'Reddito mensile'],
['Renda mensal', 'Monthly income', 'Ingreso mensual', 'Revenu mensuel', 'Reddito mensile'],
['Editar renda mensal', 'Edit monthly income', 'Editar ingreso mensual', 'Modifier le revenu mensuel', 'Modifica reddito mensile'],
['Renda líquida (R$)', 'Net income (R$)', 'Ingreso neto (R$)', 'Revenu net (R$)', 'Reddito netto (R$)'],
['Controle Financeiro', 'Financial control', 'Control financiero', 'Suivi financier', 'Controllo finanziario'],
['Entradas', 'Income', 'Ingresos', 'Entrées', 'Entrate'],
['Saídas', 'Outflows', 'Salidas', 'Sorties', 'Uscite'],
['Entrada', 'Income', 'Ingreso', 'Entrée', 'Entrata'],
['Saída', 'Expense', 'Gasto', 'Sortie', 'Uscita'],
['Saldo', 'Balance', 'Saldo', 'Solde', 'Saldo'],
['Saldo Total', 'Total balance', 'Saldo total', 'Solde total', 'Saldo totale'],
['Saldo Atual (R$)', 'Current balance (R$)', 'Saldo actual (R$)', 'Solde actuel (R$)', 'Saldo attuale (R$)'],
['Novo Saldo (R$)', 'New balance (R$)', 'Nuevo saldo (R$)', 'Nouveau solde (R$)', 'Nuovo saldo (R$)'],
['Atualizar Saldo', 'Update balance', 'Actualizar saldo', 'Mettre à jour le solde', 'Aggiorna saldo'],
['Entradas Totais', 'Total income', 'Ingresos totales', 'Entrées totales', 'Entrate totali'],
['Sobra no mês', 'Left over this month', 'Sobrante del mes', 'Reste du mois', 'Avanzo del mese'],
['Maior Saldo', 'Highest balance', 'Mayor saldo', 'Solde le plus élevé', 'Saldo più alto'],
['Lançamentos do Mês', 'This month\'s entries', 'Movimientos del mes', 'Opérations du mois', 'Movimenti del mese'],
['Últimas Movimentações (via lançamentos)', 'Latest transactions (from entries)', 'Últimos movimientos (por entradas)', 'Dernières opérations (via saisies)', 'Ultimi movimenti (dalle voci)'],
['Nenhum lançamento', 'No entries', 'Sin movimientos', 'Aucune opération', 'Nessun movimento'],
['Nenhum lançamento ainda', 'No entries yet', 'Aún no hay movimientos', 'Aucune opération pour le moment', 'Ancora nessun movimento'],
['Nenhuma entrada ainda. Comece hoje!', 'No entries yet. Start today!', 'Aún no hay entradas. ¡Empieza hoy!', 'Aucune entrée pour l\'instant. Commencez aujourd\'hui !', 'Ancora nessuna voce. Inizia oggi!'],
['Nenhum banco ainda', 'No banks yet', 'Aún no hay bancos', 'Aucune banque pour l\'instant', 'Ancora nessuna banca'],
['Nenhuma despesa cadastrada', 'No expenses registered', 'No hay gastos registrados', 'Aucune dépense enregistrée', 'Nessuna spesa registrata'],
['Nenhuma dívida!', 'No debts!', '¡Sin deudas!', 'Aucune dette !', 'Nessun debito!'],
['Nenhum lembrete ainda', 'No reminders yet', 'Aún no hay recordatorios', 'Aucun rappel pour l\'instant', 'Ancora nessun promemoria'],
['Nenhum urgente', 'Nothing urgent', 'Nada urgente', 'Rien d\'urgent', 'Nessuna urgenza'],
['Nenhuma nota ainda. Capture suas ideias!', 'No notes yet. Capture your ideas!', 'Aún no hay notas. ¡Captura tus ideas!', 'Aucune note pour l\'instant. Notez vos idées !', 'Ancora nessuna nota. Cattura le tue idee!'],
['Nenhuma reunião', 'No meetings', 'Sin reuniones', 'Aucune réunion', 'Nessuna riunione'],
['Nenhuma reunião agendada', 'No meetings scheduled', 'No hay reuniones programadas', 'Aucune réunion prévue', 'Nessuna riunione in programma'],
['Nenhum hábito ainda.', 'No habits yet.', 'Aún no hay hábitos.', 'Aucune habitude pour l\'instant.', 'Ancora nessuna abitudine.'],
['Suas despesas', 'Your expenses', 'Tus gastos', 'Vos dépenses', 'Le tue spese'],
['Despesas Mensais', 'Monthly expenses', 'Gastos mensuales', 'Dépenses mensuelles', 'Spese mensili'],
['Total de despesas', 'Total expenses', 'Total de gastos', 'Total des dépenses', 'Totale spese'],
['Gastos Fixos', 'Fixed expenses', 'Gastos fijos', 'Dépenses fixes', 'Spese fisse'],
['Gasto fixo: academia', 'Fixed expense: gym', 'Gasto fijo: gimnasio', 'Dépense fixe : salle de sport', 'Spesa fissa: palestra'],
['Mensalidade (R$). Use 0 se não tiver.', 'Monthly fee (R$). Use 0 if none.', 'Cuota mensual (R$). Usa 0 si no tienes.', 'Mensualité (R$). Mettez 0 si aucune.', 'Quota mensile (R$). Usa 0 se non hai.'],
['renda − academia − despesas', 'income − gym − expenses', 'ingreso − gimnasio − gastos', 'revenu − salle − dépenses', 'reddito − palestra − spese'],
['Categoria', 'Category', 'Categoría', 'Catégorie', 'Categoria'],
['Descrição', 'Description', 'Descripción', 'Description', 'Descrizione'],
['Valor (R$)', 'Amount (R$)', 'Valor (R$)', 'Montant (R$)', 'Importo (R$)'],
['Valor Total (R$)', 'Total amount (R$)', 'Valor total (R$)', 'Montant total (R$)', 'Importo totale (R$)'],
['Data', 'Date', 'Fecha', 'Date', 'Data'],
['Tipo', 'Type', 'Tipo', 'Type', 'Tipo'],
['Tipo de Conta', 'Account type', 'Tipo de cuenta', 'Type de compte', 'Tipo di conto'],
['Período', 'Period', 'Período', 'Période', 'Periodo'],
['Nome', 'Name', 'Nombre', 'Nom', 'Nome'],
['Nome:', 'Name:', 'Nombre:', 'Nom :', 'Nome:'],
['Moradia', 'Housing', 'Vivienda', 'Logement', 'Casa'],
['Alimentação', 'Food', 'Alimentación', 'Alimentation', 'Alimentazione'],
['Transporte', 'Transport', 'Transporte', 'Transport', 'Trasporti'],
['Saúde', 'Health', 'Salud', 'Santé', 'Salute'],
['Educação', 'Education', 'Educación', 'Éducation', 'Istruzione'],
['Lazer', 'Leisure', 'Ocio', 'Loisirs', 'Svago'],
['Assinaturas', 'Subscriptions', 'Suscripciones', 'Abonnements', 'Abbonamenti'],
['Outro', 'Other', 'Otro', 'Autre', 'Altro'],
['Outros', 'Other', 'Otros', 'Autres', 'Altri'],
['Cartão de crédito', 'Credit card', 'Tarjeta de crédito', 'Carte de crédit', 'Carta di credito'],
['Cheque especial', 'Overdraft', 'Descubierto', 'Découvert', 'Scoperto'],
['Empréstimo', 'Loan', 'Préstamo', 'Prêt', 'Prestito'],
['Financiamento', 'Financing', 'Financiación', 'Financement', 'Finanziamento'],
['Conta Corrente', 'Checking account', 'Cuenta corriente', 'Compte courant', 'Conto corrente'],
['Conta Poupança', 'Savings account', 'Cuenta de ahorros', 'Compte d\'épargne', 'Conto risparmio'],
['Conta Salário', 'Salary account', 'Cuenta de nómina', 'Compte salaire', 'Conto stipendio'],
['Conta Digital', 'Digital account', 'Cuenta digital', 'Compte digital', 'Conto digitale'],
['Bancos e cartões', 'Banks and cards', 'Bancos y tarjetas', 'Banques et cartes', 'Banche e carte'],
['Meus Bancos', 'My banks', 'Mis bancos', 'Mes banques', 'Le mie banche'],
['Suas Contas', 'Your accounts', 'Tus cuentas', 'Vos comptes', 'I tuoi conti'],
['Contas Ativas', 'Active accounts', 'Cuentas activas', 'Comptes actifs', 'Conti attivi'],
['todos os bancos', 'all banks', 'todos los bancos', 'toutes les banques', 'tutte le banche'],
['Gestão de Dívidas', 'Debt management', 'Gestión de deudas', 'Gestion des dettes', 'Gestione dei debiti'],
['Nome da Dívida', 'Debt name', 'Nombre de la deuda', 'Nom de la dette', 'Nome del debito'],
['Total em Dívidas', 'Total debt', 'Total en deudas', 'Total des dettes', 'Totale debiti'],
['Parcela Mensal (R$)', 'Monthly payment (R$)', 'Cuota mensual (R$)', 'Mensualité (R$)', 'Rata mensile (R$)'],
['Nº de Parcelas Restantes', 'Remaining installments', 'N.º de cuotas restantes', 'Nb de mensualités restantes', 'N. di rate rimanenti'],
['Parcelas/Mês', 'Installments/month', 'Cuotas/mes', 'Mensualités/mois', 'Rate/mese'],
['Dia do vencimento (opcional)', 'Due day (optional)', 'Día de vencimiento (opcional)', 'Jour d\'échéance (facultatif)', 'Giorno di scadenza (facoltativo)'],
['Quitadas', 'Paid off', 'Saldadas', 'Soldées', 'Estinti'],
['cadastrada(s)', 'registered', 'registrada(s)', 'enregistrée(s)', 'registrato/i'],
['paga(s) no mês', 'paid this month', 'pagada(s) en el mes', 'payée(s) ce mois', 'pagato/i nel mese'],
['Evolução · hoje', 'Growth · today', 'Evolución · hoy', 'Évolution · aujourd\'hui', 'Evoluzione · oggi'],
['Hábitos', 'Habits', 'Hábitos', 'Habitudes', 'Abitudini'],
['Conquistas', 'Achievements', 'Logros', 'Réussites', 'Traguardi'],
['Feitos Hoje', 'Done today', 'Hechos hoy', 'Faits aujourd\'hui', 'Fatti oggi'],
['Sequência Atual', 'Current streak', 'Racha actual', 'Série en cours', 'Serie attuale'],
['Humor Médio', 'Average mood', 'Ánimo medio', 'Humeur moyenne', 'Umore medio'],
['Intenção do dia', 'Intention of the day', 'Intención del día', 'Intention du jour', 'Intenzione del giorno'],
['Revisão da semana', 'Weekly review', 'Revisión semanal', 'Bilan de la semaine', 'Revisione settimanale'],
['Resumo dos últimos 7 dias', 'Last 7 days summary', 'Resumen de los últimos 7 días', 'Résumé des 7 derniers jours', 'Riepilogo degli ultimi 7 giorni'],
['Resumo semanal, conquistas, revisão', 'Weekly summary, achievements, review', 'Resumen semanal, logros, revisión', 'Résumé hebdo, réussites, bilan', 'Riepilogo settimanale, traguardi, revisione'],
['Resumo, conquistas e revisão semanal', 'Summary, achievements and weekly review', 'Resumen, logros y revisión semanal', 'Résumé, réussites et bilan hebdomadaire', 'Riepilogo, traguardi e revisione settimanale'],
['Evolução: hábitos, score, intenção', 'Growth: habits, score, intention', 'Evolución: hábitos, puntuación, intención', 'Évolution : habitudes, score, intention', 'Evoluzione: abitudini, punteggio, intenzione'],
['Score de disciplina · hoje', 'Discipline score · today', 'Puntuación de disciplina · hoy', 'Score de discipline · aujourd\'hui', 'Punteggio di disciplina · oggi'],
['média /100', 'average /100', 'media /100', 'moyenne /100', 'media /100'],
['dias fortes', 'strong days', 'días fuertes', 'jours forts', 'giorni forti'],
['hábito top', 'top habit', 'hábito top', 'habitude top', 'abitudine top'],
['Dia perfeito', 'Perfect day', 'Día perfecto', 'Journée parfaite', 'Giornata perfetta'],
['Primeira revisão', 'First review', 'Primera revisión', 'Premier bilan', 'Prima revisione'],
['3 dias seguidos', '3 days in a row', '3 días seguidos', '3 jours d\'affilée', '3 giorni di fila'],
['7 dias seguidos', '7 days in a row', '7 días seguidos', '7 jours d\'affilée', '7 giorni di fila'],
['30 dias seguidos', '30 days in a row', '30 días seguidos', '30 jours d\'affilée', '30 giorni di fila'],
['100 dias seguidos', '100 days in a row', '100 días seguidos', '100 jours d\'affilée', '100 giorni di fila'],
['Adicione seu primeiro hábito para começar a contar sua evolução.', 'Add your first habit to start tracking your growth.', 'Añade tu primer hábito para empezar a medir tu evolución.', 'Ajoutez votre première habitude pour suivre votre évolution.', 'Aggiungi la tua prima abitudine per iniziare a misurare la tua evoluzione.'],
['Crie hábitos e marque o que fizer. Em 7 dias o resumo ganha forma.', 'Create habits and check them off. In 7 days your summary takes shape.', 'Crea hábitos y marca lo que hagas. En 7 días el resumen toma forma.', 'Créez des habitudes et cochez-les. En 7 jours, le résumé prend forme.', 'Crea abitudini e spuntale. In 7 giorni il riepilogo prende forma.'],
['Crie seus hábitos na aba Evolução', 'Create your habits in the Growth tab', 'Crea tus hábitos en la pestaña Evolución', 'Créez vos habitudes dans l\'onglet Évolution', 'Crea le tue abitudini nella scheda Evoluzione'],
['Aba Evolução', 'Growth tab', 'Pestaña Evolución', 'Onglet Évolution', 'Scheda Evoluzione'],
['Novo hábito (ex: acordar 6h, ler 10 páginas)', 'New habit (e.g. wake at 6, read 10 pages)', 'Nuevo hábito (ej: despertar 6h, leer 10 páginas)', 'Nouvelle habitude (ex : se lever à 6h, lire 10 pages)', 'Nuova abitudine (es: sveglia alle 6, leggere 10 pagine)'],
['Remover este hábito?', 'Remove this habit?', '¿Quitar este hábito?', 'Supprimer cette habitude ?', 'Rimuovere questa abitudine?'],
['Uma intenção clara para o próximo dia...', 'A clear intention for tomorrow...', 'Una intención clara para el día siguiente...', 'Une intention claire pour demain...', 'Un\'intenzione chiara per il giorno dopo...'],
['Uma frase. Escreveu, comprometeu.', 'One sentence. Write it, commit to it.', 'Una frase. Escribirlo es comprometerse.', 'Une phrase. Écrite, c\'est engagé.', 'Una frase. Scritta, è un impegno.'],
['Ex: treinar e fechar o orçamento', 'E.g. work out and close the budget', 'Ej: entrenar y cerrar el presupuesto', 'Ex : s\'entraîner et boucler le budget', 'Es: allenarsi e chiudere il budget'],
['Ex: Ler 20 minutos', 'E.g. Read 20 minutes', 'Ej: Leer 20 minutos', 'Ex : Lire 20 minutes', 'Es: Leggere 20 minuti'],
['Maior vitória', 'Biggest win', 'Mayor victoria', 'Plus belle victoire', 'Vittoria più grande'],
['Onde falhei', 'Where I failed', 'Dónde fallé', 'Où j\'ai échoué', 'Dove ho sbagliato'],
['Foco da próxima semana', 'Focus for next week', 'Foco de la próxima semana', 'Priorité de la semaine prochaine', 'Focus della prossima settimana'],
['Algo que você fez bem, por menor que seja...', 'Something you did well, however small...', 'Algo que hiciste bien, por pequeño que sea...', 'Quelque chose que vous avez bien fait, même petit...', 'Qualcosa che hai fatto bene, anche piccolo...'],
['Seja honesto, isso é só pra você...', 'Be honest, this is just for you...', 'Sé honesto, esto es solo para ti...', 'Soyez honnête, c\'est juste pour vous...', 'Sii onesto, è solo per te...'],
['Dia completo. Isso é consistência.', 'Complete day. That\'s consistency.', 'Día completo. Eso es constancia.', 'Journée complète. C\'est ça, la constance.', 'Giornata completa. Questa è costanza.'],
['Bom ritmo. Continue, um hábito de cada vez.', 'Good pace. Keep going, one habit at a time.', 'Buen ritmo. Sigue, un hábito a la vez.', 'Bon rythme. Continuez, une habitude à la fois.', 'Buon ritmo. Continua, un\'abitudine alla volta.'],
['Quase lá. Falta pouco para fechar o dia.', 'Almost there. Just a little left to close the day.', 'Casi. Falta poco para cerrar el día.', 'Presque. Il en reste peu pour clore la journée.', 'Quasi. Manca poco per chiudere la giornata.'],
['O dia ainda está aberto. Comece pelo mais fácil.', 'The day is still open. Start with the easiest.', 'El día sigue abierto. Empieza por lo más fácil.', 'La journée est encore ouverte. Commencez par le plus facile.', 'La giornata è ancora aperta. Inizia dal più facile.'],
['Semana forte. Mantenha o ritmo e suba um degrau: acrescente um hábito pequeno.', 'Strong week. Keep the pace and step it up: add one small habit.', 'Semana fuerte. Mantén el ritmo y sube un escalón: añade un hábito pequeño.', 'Semaine solide. Gardez le rythme et montez d\'un cran : ajoutez une petite habitude.', 'Settimana forte. Mantieni il ritmo e sali di un gradino: aggiungi una piccola abitudine.'],
['Semana boa, com espaço para crescer.', 'Good week, with room to grow.', 'Buena semana, con espacio para crecer.', 'Bonne semaine, avec de la marge pour progresser.', 'Buona settimana, con spazio per crescere.'],
['Semana puxada. Reduza para 2 ou 3 hábitos essenciais e volte a ganhar tração.', 'Tough week. Cut down to 2 or 3 essential habits and regain traction.', 'Semana dura. Reduce a 2 o 3 hábitos esenciales y recupera impulso.', 'Semaine difficile. Réduisez à 2 ou 3 habitudes essentielles et reprenez de l\'élan.', 'Settimana dura. Riduci a 2 o 3 abitudini essenziali e riprendi slancio.'],
['Diário de Autoconhecimento', 'Self-knowledge journal', 'Diario de autoconocimiento', 'Journal d\'introspection', 'Diario di autoconoscenza'],
['Diário e Notas', 'Journal and notes', 'Diario y notas', 'Journal et notes', 'Diario e note'],
['Notas Rápidas', 'Quick notes', 'Notas rápidas', 'Notes rapides', 'Note rapide'],
['Nova Entrada no Diário', 'New journal entry', 'Nueva entrada en el diario', 'Nouvelle entrée du journal', 'Nuova voce del diario'],
['Como você está hoje?', 'How are you today?', '¿Cómo estás hoy?', 'Comment allez-vous aujourd\'hui ?', 'Come stai oggi?'],
['Qual foi sua maior vitória hoje?', 'What was your biggest win today?', '¿Cuál fue tu mayor victoria hoy?', 'Quelle a été votre plus belle victoire aujourd\'hui ?', 'Qual è stata la tua vittoria più grande oggi?'],
['O que te desafiou ou travou?', 'What challenged or blocked you?', '¿Qué te desafió o bloqueó?', 'Qu\'est-ce qui vous a défié ou bloqué ?', 'Cosa ti ha messo alla prova o bloccato?'],
['O que você quer focar amanhã?', 'What do you want to focus on tomorrow?', '¿En qué quieres enfocarte mañana?', 'Sur quoi voulez-vous vous concentrer demain ?', 'Su cosa vuoi concentrarti domani?'],
['Pensamento livre (opcional)', 'Free thought (optional)', 'Pensamiento libre (opcional)', 'Pensée libre (facultatif)', 'Pensiero libero (facoltativo)'],
['Qualquer coisa que está na sua cabeça...', 'Anything on your mind...', 'Cualquier cosa que tengas en la cabeza...', 'Tout ce qui vous passe par la tête...', 'Qualsiasi cosa ti passi per la testa...'],
['Ideia', 'Idea', 'Idea', 'Idée', 'Idea'],
['Ideias', 'Ideas', 'Ideas', 'Idées', 'Idee'],
['Objetivo', 'Goal', 'Objetivo', 'Objectif', 'Obiettivo'],
['Objetivos', 'Goals', 'Objetivos', 'Objectifs', 'Obiettivi'],
['Aprendizado', 'Learning', 'Aprendizaje', 'Apprentissage', 'Apprendimento'],
['Reflexão', 'Reflection', 'Reflexión', 'Réflexion', 'Riflessione'],
['Título', 'Title', 'Título', 'Titre', 'Titolo'],
['Conteúdo', 'Content', 'Contenido', 'Contenu', 'Contenuto'],
['Tags', 'Tags', 'Etiquetas', 'Étiquettes', 'Tag'],
['Buscar notas...', 'Search notes...', 'Buscar notas...', 'Rechercher des notes...', 'Cerca note...'],
['Escreva sua nota aqui...', 'Write your note here...', 'Escribe tu nota aquí...', 'Écrivez votre note ici...', 'Scrivi qui la tua nota...'],
['Ex: foco, gratidão, produtividade (separadas por vírgula)', 'E.g. focus, gratitude, productivity (comma-separated)', 'Ej: foco, gratitud, productividad (separadas por coma)', 'Ex : focus, gratitude, productivité (séparés par des virgules)', 'Es: focus, gratitudine, produttività (separati da virgola)'],
['Ex: Ideia de negócio, insight...', 'E.g. Business idea, insight...', 'Ej: Idea de negocio, reflexión...', 'Ex : Idée d\'entreprise, intuition...', 'Es: Idea di business, intuizione...'],
['Meu Treino', 'My workout', 'Mi entrenamiento', 'Mon entraînement', 'Il mio allenamento'],
['Segunda', 'Monday', 'Lunes', 'Lundi', 'Lunedì'],
['Terça', 'Tuesday', 'Martes', 'Mardi', 'Martedì'],
['Quarta', 'Wednesday', 'Miércoles', 'Mercredi', 'Mercoledì'],
['Quinta', 'Thursday', 'Jueves', 'Jeudi', 'Giovedì'],
['Sexta', 'Friday', 'Viernes', 'Vendredi', 'Venerdì'],
['Sábado', 'Saturday', 'Sábado', 'Samedi', 'Sabato'],
['Domingo', 'Sunday', 'Domingo', 'Dimanche', 'Domenica'],
['Domingo (Descanso)', 'Sunday (Rest)', 'Domingo (Descanso)', 'Dimanche (Repos)', 'Domenica (Riposo)'],
['dom', 'Sun', 'dom', 'dim', 'dom'], ['seg', 'Mon', 'lun', 'lun', 'lun'], ['ter', 'Tue', 'mar', 'mar', 'mar'],
['qua', 'Wed', 'mié', 'mer', 'mer'], ['qui', 'Thu', 'jue', 'jeu', 'gio'], ['sex', 'Fri', 'vie', 'ven', 'ven'], ['sáb', 'Sat', 'sáb', 'sam', 'sab'],
['Dia da Semana', 'Day of the week', 'Día de la semana', 'Jour de la semaine', 'Giorno della settimana'],
['Dia', 'Day', 'Día', 'Jour', 'Giorno'],
['Dia Atual', 'Current day', 'Día actual', 'Jour actuel', 'Giorno attuale'],
['Academia', 'Gym', 'Gimnasio', 'Salle de sport', 'Palestra'],
['Academia (se for dia)', 'Gym (if it\'s a gym day)', 'Gimnasio (si toca)', 'Salle de sport (si c\'est un jour de sport)', 'Palestra (se è giorno di allenamento)'],
['Peito - Crucifixo 3x12', 'Chest - Fly 3x12', 'Pecho - Aperturas 3x12', 'Pectoraux - Écartés 3x12', 'Petto - Croci 3x12'],
['Peito - Supino reto 4x10', 'Chest - Bench press 4x10', 'Pecho - Press de banca 4x10', 'Pectoraux - Développé couché 4x10', 'Petto - Panca piana 4x10'],
['Tríceps - Pulley 3x12', 'Triceps - Pushdown 3x12', 'Tríceps - Polea 3x12', 'Triceps - Poulie 3x12', 'Tricipiti - Pushdown 3x12'],
['Bíceps - Rosca direta 3x10', 'Biceps - Barbell curl 3x10', 'Bíceps - Curl directo 3x10', 'Biceps - Curl barre 3x10', 'Bicipiti - Curl con bilanciere 3x10'],
['Ombro - Elevação lateral 3x12', 'Shoulders - Lateral raise 3x12', 'Hombro - Elevación lateral 3x12', 'Épaules - Élévation latérale 3x12', 'Spalle - Alzate laterali 3x12'],
['Trapézio 3x12', 'Traps 3x12', 'Trapecio 3x12', 'Trapèzes 3x12', 'Trapezio 3x12'],
['Ex: Supino reto 4x10', 'E.g. Bench press 4x10', 'Ej: Press de banca 4x10', 'Ex : Développé couché 4x10', 'Es: Panca piana 4x10'],
['Informe o exercício!', 'Enter the exercise!', '¡Indica el ejercicio!', 'Indiquez l\'exercice !', 'Inserisci l\'esercizio!'],
['Rotina Diária', 'Daily routine', 'Rutina diaria', 'Routine quotidienne', 'Routine quotidiana'],
['Rotina, Lembretes, Backup', 'Routine, Reminders, Backup', 'Rutina, recordatorios, copia', 'Routine, rappels, sauvegarde', 'Routine, promemoria, backup'],
['Manhã', 'Morning', 'Mañana', 'Matin', 'Mattina'],
['Tarde', 'Afternoon', 'Tarde', 'Après-midi', 'Pomeriggio'],
['Noite', 'Night', 'Noche', 'Soir', 'Sera'],
['Progresso do Dia', 'Today\'s progress', 'Progreso del día', 'Progression du jour', 'Progresso del giorno'],
['Acordar e beber água', 'Wake up and drink water', 'Despertar y beber agua', 'Se lever et boire de l\'eau', 'Svegliarsi e bere acqua'],
['Café da manhã saudável', 'Healthy breakfast', 'Desayuno saludable', 'Petit-déjeuner sain', 'Colazione sana'],
['Almoçar sem exageros', 'Eat lunch without overdoing it', 'Almorzar sin excesos', 'Déjeuner sans excès', 'Pranzare senza esagerare'],
['Checar finanças do dia', 'Check the day\'s finances', 'Revisar las finanzas del día', 'Vérifier les finances du jour', 'Controllare le finanze del giorno'],
['Revisar gastos do dia', 'Review the day\'s spending', 'Revisar los gastos del día', 'Revoir les dépenses du jour', 'Rivedere le spese del giorno'],
['Revisar o dia (agenda)', 'Review the day (agenda)', 'Revisar el día (agenda)', 'Revoir la journée (agenda)', 'Rivedere la giornata (agenda)'],
['Preparar roupa para amanhã', 'Lay out clothes for tomorrow', 'Preparar la ropa de mañana', 'Préparer les vêtements de demain', 'Preparare i vestiti per domani'],
['Dormir até 23h', 'Sleep by 11 pm', 'Dormir antes de las 23h', 'Dormir avant 23h', 'Dormire entro le 23'],
['Lembretes Urgentes', 'Urgent reminders', 'Recordatorios urgentes', 'Rappels urgents', 'Promemoria urgenti'],
['Prioridade', 'Priority', 'Prioridad', 'Priorité', 'Priorità'],
['Alta', 'High', 'Alta', 'Haute', 'Alta'], ['Média', 'Medium', 'Media', 'Moyenne', 'Media'], ['Baixa', 'Low', 'Baja', 'Basse', 'Bassa'],
['Vai lá!', 'Go for it!', '¡Vamos!', 'Allez-y !', 'Vai!'],
['Ex: Pagar conta de luz', 'E.g. Pay the electricity bill', 'Ej: Pagar la luz', 'Ex : Payer l\'électricité', 'Es: Pagare la bolletta della luce'],
['Preencha o lembrete!', 'Fill in the reminder!', '¡Completa el recordatorio!', 'Remplissez le rappel !', 'Compila il promemoria!'],
['Próximas Reuniões', 'Upcoming meetings', 'Próximas reuniones', 'Prochaines réunions', 'Prossime riunioni'],
['Reuniões & Compromissos', 'Meetings & appointments', 'Reuniones y compromisos', 'Réunions et rendez-vous', 'Riunioni e impegni'],
['Horário', 'Time', 'Hora', 'Heure', 'Orario'],
['Local / Link', 'Place / Link', 'Lugar / Enlace', 'Lieu / Lien', 'Luogo / Link'],
['Ex: Reunião com chefe', 'E.g. Meeting with boss', 'Ej: Reunión con el jefe', 'Ex : Réunion avec le patron', 'Es: Riunione con il capo'],
['Ex: Sala 3 / Meet', 'E.g. Room 3 / Meet', 'Ej: Sala 3 / Meet', 'Ex : Salle 3 / Meet', 'Es: Sala 3 / Meet'],
['Ex: Aluguel, internet...', 'E.g. Rent, internet...', 'Ej: Alquiler, internet...', 'Ex : Loyer, internet...', 'Es: Affitto, internet...'],
['Ex: Cartão Nubank', 'E.g. Nubank card', 'Ej: Tarjeta Nubank', 'Ex : Carte Nubank', 'Es: Carta Nubank'],
['Ex: Mercado, Uber...', 'E.g. Groceries, Uber...', 'Ej: Súper, Uber...', 'Ex : Courses, Uber...', 'Es: Spesa, Uber...'],
['Ex: 10', 'E.g. 10', 'Ej: 10', 'Ex : 10', 'Es: 10'], ['Ex: 12', 'E.g. 12', 'Ej: 12', 'Ex : 12', 'Es: 12'],
['Não definido', 'Not set', 'Sin definir', 'Non défini', 'Non definito'], ['não definido', 'not set', 'sin definir', 'non défini', 'non definito'],
['0 dias', '0 days', '0 días', '0 jour', '0 giorni'],
['O que você vai fazer?', 'What are you going to do?', '¿Qué vas a hacer?', 'Que allez-vous faire ?', 'Cosa farai?'],
['Ex: Estudar matemática', 'E.g. Study math', 'Ej: Estudiar matemáticas', 'Ex : Étudier les maths', 'Es: Studiare matematica'],
['Repetir toda semana neste dia', 'Repeat every week on this day', 'Repetir cada semana este día', 'Répéter chaque semaine ce jour-là', 'Ripeti ogni settimana in questo giorno'],
['Só este dia', 'Only this day', 'Solo este día', 'Seulement ce jour', 'Solo questo giorno'],
['Começo', 'Start', 'Inicio', 'Début', 'Inizio'],
['Fim', 'End', 'Fin', 'Fin', 'Fine'],
['Escola', 'School', 'Escuela', 'École', 'Scuola'],
['Estudo', 'Study', 'Estudio', 'Étude', 'Studio'],
['Foco', 'Focus', 'Foco', 'Concentration', 'Focus'],
['Sono', 'Sleep', 'Sueño', 'Sommeil', 'Sonno'],
['Social', 'Social', 'Social', 'Social', 'Sociale'],
['Dia de escola', 'School day', 'Día de escuela', 'Jour d\'école', 'Giorno di scuola'],
['Estudo em casa', 'Study at home', 'Estudio en casa', 'Étude à la maison', 'Studio a casa'],
['Acordar e se arrumar', 'Wake up and get ready', 'Despertar y arreglarse', 'Se lever et se préparer', 'Svegliarsi e prepararsi'],
['Dormir', 'Sleep', 'Dormir', 'Dormir', 'Dormire'],
['Rotina de estudo', 'Study routine', 'Rutina de estudio', 'Routine d\'étude', 'Routine di studio'],
['Foco profundo', 'Deep focus', 'Foco profundo', 'Concentration profonde', 'Focus profondo'],
['Revisão', 'Review', 'Repaso', 'Révision', 'Ripasso'],
['Leitura', 'Reading', 'Lectura', 'Lecture', 'Lettura'],
['Treino 3x', 'Workout 3x', 'Entreno 3x', 'Entraînement 3x', 'Allenamento 3x'],
['Modelo aplicado', 'Template applied', 'Plantilla aplicada', 'Modèle appliqué', 'Modello applicato'],
['Edite qualquer bloco clicando nele', 'Edit any block by clicking it', 'Edita cualquier bloque haciendo clic', 'Modifiez un bloc en cliquant dessus', 'Modifica qualsiasi blocco cliccandoci sopra'],
['Equilíbrio · período visível', 'Balance · visible period', 'Equilibrio · período visible', 'Équilibre · période affichée', 'Equilibrio · periodo visibile'],
['Crie blocos para ver como seu tempo está distribuído.', 'Create blocks to see how your time is distributed.', 'Crea bloques para ver cómo se reparte tu tiempo.', 'Créez des blocs pour voir comment votre temps est réparti.', 'Crea blocchi per vedere come è distribuito il tuo tempo.'],
['Nada planejado para hoje. Toque em "+ Bloco" ou aplique um modelo.', 'Nothing planned for today. Tap "+ Block" or apply a template.', 'Nada planificado para hoy. Toca "+ Bloque" o aplica una plantilla.', 'Rien de prévu aujourd\'hui. Touchez "+ Bloc" ou appliquez un modèle.', 'Niente in programma per oggi. Tocca "+ Blocco" o applica un modello.'],
['Arraste os cartões entre as colunas (ou use as setas no celular).', 'Drag cards between columns (or use the arrows on mobile).', 'Arrastra las tarjetas entre columnas (o usa las flechas en el móvil).', 'Faites glisser les cartes entre les colonnes (ou utilisez les flèches sur mobile).', 'Trascina le schede tra le colonne (o usa le frecce su mobile).'],
['A fazer', 'To do', 'Por hacer', 'À faire', 'Da fare'], ['Fazendo', 'Doing', 'En curso', 'En cours', 'In corso'], ['Feito', 'Done', 'Hecho', 'Terminé', 'Fatto'],
['Nova tarefa', 'New task', 'Nueva tarea', 'Nouvelle tâche', 'Nuova attività'],
['modo foco', 'focus mode', 'modo foco', 'mode concentration', 'modalità focus'],
['Pausar', 'Pause', 'Pausar', 'Pause', 'Pausa'], ['Continuar', 'Resume', 'Continuar', 'Reprendre', 'Riprendi'], ['Encerrar', 'End', 'Terminar', 'Terminer', 'Termina'],
['Foco concluído', 'Focus complete', 'Foco completado', 'Concentration terminée', 'Focus completato'],
['Foco encerrado', 'Focus ended', 'Foco terminado', 'Concentration terminée', 'Focus terminato'],
['Bloco marcado como feito', 'Block marked as done', 'Bloque marcado como hecho', 'Bloc marqué comme terminé', 'Blocco segnato come fatto'],
['blocos feitos', 'blocks done', 'bloques hechos', 'blocs terminés', 'blocchi fatti'],
['de foco', 'of focus', 'de foco', 'de concentration', 'di focus'],
['Faltou algo', 'Something is missing', 'Falta algo', 'Il manque quelque chose', 'Manca qualcosa'],
['Preencha título, dia e horários', 'Fill in title, day and times', 'Completa título, día y horas', 'Remplissez titre, jour et horaires', 'Compila titolo, giorno e orari'],
['O fim precisa ser depois do início', 'End must be after start', 'El fin debe ser posterior al inicio', 'La fin doit être après le début', 'La fine deve essere dopo l\'inizio'],
['Escolha um modelo (digite o número):\n1 = Dia de escola (seg a sex)\n2 = Rotina de estudo (seg a sex)\n3 = Treino 3x por semana', 'Pick a template (type the number):\n1 = School day (Mon–Fri)\n2 = Study routine (Mon–Fri)\n3 = Workout 3x a week', 'Elige una plantilla (escribe el número):\n1 = Día de escuela (lun–vie)\n2 = Rutina de estudio (lun–vie)\n3 = Entreno 3 veces por semana', 'Choisissez un modèle (tapez le numéro) :\n1 = Jour d\'école (lun–ven)\n2 = Routine d\'étude (lun–ven)\n3 = Entraînement 3x par semaine', 'Scegli un modello (digita il numero):\n1 = Giorno di scuola (lun–ven)\n2 = Routine di studio (lun–ven)\n3 = Allenamento 3 volte a settimana'],
['Nenhum treino na agenda. Que tal um bloco de 30 minutos?', 'No workouts on your agenda. How about a 30-minute block?', 'Ningún entreno en la agenda. ¿Qué tal un bloque de 30 minutos?', 'Aucun entraînement dans l\'agenda. Et si vous ajoutiez un bloc de 30 minutes ?', 'Nessun allenamento in agenda. Che ne dici di un blocco da 30 minuti?'],
['Sem lazer planejado. Descansar também faz parte da evolução.', 'No leisure planned. Resting is part of growth too.', 'Sin ocio planificado. Descansar también es parte de la evolución.', 'Aucun loisir prévu. Se reposer fait aussi partie de l\'évolution.', 'Nessuno svago in programma. Anche riposare fa parte dell\'evoluzione.'],
['Pouco tempo de estudo ou foco planejado. Reserve um bloco fixo por dia.', 'Little study or focus time planned. Reserve a fixed block each day.', 'Poco tiempo de estudio o foco planificado. Reserva un bloque fijo por día.', 'Peu de temps d\'étude ou de concentration prévu. Réservez un bloc fixe par jour.', 'Poco tempo di studio o focus pianificato. Riserva un blocco fisso al giorno.'],
['Distribuição equilibrada. Mantenha e ajuste conforme a semana pedir.', 'Well balanced. Keep it up and adjust as the week demands.', 'Distribución equilibrada. Mantenla y ajusta según pida la semana.', 'Répartition équilibrée. Gardez-la et ajustez selon la semaine.', 'Distribuzione equilibrata. Mantienila e adatta secondo la settimana.'],
['"Adicionar à Tela de Início"', '"Add to Home Screen"', '"Añadir a pantalla de inicio"', '"Sur l\'écran d\'accueil"', '"Aggiungi alla schermata Home"'],
['. Assim seus dados ficam seguros para sempre, mesmo que o iPhone seja trocado ou resetado.', '. That way your data stays safe forever, even if your iPhone is replaced or reset.', '. Así tus datos quedan seguros para siempre, aunque cambies o restablezcas el iPhone.', '. Ainsi vos données restent en sécurité, même si l\'iPhone est changé ou réinitialisé.', '. Così i tuoi dati restano al sicuro per sempre, anche se cambi o ripristini l\'iPhone.'],
['Desconto fixo', 'Fixed deduction', 'Descuento fijo', 'Déduction fixe', 'Detrazione fissa'],
['Início, Finanças, Despesas', 'Home, Finance, Expenses', 'Inicio, Finanzas, Gastos', 'Accueil, Finances, Dépenses', 'Home, Finanze, Spese'],
['O que torna hoje um bom dia?', 'What makes today a good day?', '¿Qué hace que hoy sea un buen día?', 'Qu\'est-ce qui fait de cette journée une bonne journée ?', 'Cosa rende oggi una buona giornata?'],
['Pode atualizar quando quiser em ⚙️ Configurações', 'You can update it anytime in ⚙️ Settings', 'Puedes actualizarlo cuando quieras en ⚙️ Configuración', 'Vous pouvez le modifier à tout moment dans ⚙️ Paramètres', 'Puoi aggiornarlo quando vuoi in ⚙️ Impostazioni'],
['e salve no', 'and save it to', 'y guárdalo en', 'et enregistrez-le dans', 'e salvalo in'],
['Plano Essencial (grátis)', 'Essential plan (free)', 'Plan Esencial (gratis)', 'Forfait Essentiel (gratuit)', 'Piano Essenziale (gratis)'],
['Essencial', 'Essential', 'Esencial', 'Essentiel', 'Essenziale'],
['Mensal', 'Monthly', 'Mensual', 'Mensuel', 'Mensile'], ['Trimestral', 'Quarterly', 'Trimestral', 'Trimestriel', 'Trimestrale'], ['Anual', 'Yearly', 'Anual', 'Annuel', 'Annuale'],
['/mês', '/month', '/mes', '/mois', '/mese'], ['/3 meses', '/3 months', '/3 meses', '/3 mois', '/3 mesi'], ['/ano', '/year', '/año', '/an', '/anno'],
['melhor valor', 'best value', 'mejor valor', 'meilleure offre', 'miglior valore'],
['ilimitado', 'unlimited', 'ilimitado', 'illimité', 'illimitato'],
['até 10 despesas', 'up to 10 expenses', 'hasta 10 gastos', 'jusqu\'à 10 dépenses', 'fino a 10 spese'],
['3 hábitos', '3 habits', '3 hábitos', '3 habitudes', '3 abitudini'], ['4 revisões', '4 reviews', '4 revisiones', '4 bilans', '4 revisioni'], ['10 de cada', '10 of each', '10 de cada uno', '10 de chaque', '10 per tipo'],
['Hábitos ilimitados', 'Unlimited habits', 'Hábitos ilimitados', 'Habitudes illimitées', 'Abitudini illimitate'],
['Diário ilimitado', 'Unlimited journal', 'Diario ilimitado', 'Journal illimité', 'Diario illimitato'],
['O que cada plano inclui', 'What each plan includes', 'Qué incluye cada plan', 'Ce que comprend chaque forfait', 'Cosa include ogni piano'],
['Sem fidelidade. Cancele quando quiser.', 'No lock-in. Cancel anytime.', 'Sin permanencia. Cancela cuando quieras.', 'Sans engagement. Résiliez quand vous voulez.', 'Nessun vincolo. Annulla quando vuoi.'],
['Todo novo cadastro recebe 7 dias de teste do Pro, sem custo.', 'Every new sign-up gets a 7-day Pro trial, free.', 'Cada nuevo registro recibe 7 días de prueba Pro, sin costo.', 'Chaque nouvelle inscription reçoit 7 jours d\'essai Pro gratuit.', 'Ogni nuova iscrizione riceve 7 giorni di prova Pro gratuita.'],
['faz parte do plano Pro. Escolha um plano abaixo para liberar.', 'is part of the Pro plan. Choose a plan below to unlock it.', 'es parte del plan Pro. Elige un plan abajo para desbloquearlo.', 'fait partie du forfait Pro. Choisissez un forfait ci-dessous pour le débloquer.', 'fa parte del piano Pro. Scegli un piano qui sotto per sbloccarlo.'],
['Último save:', 'Last save:', 'Último guardado:', 'Dernière sauvegarde :', 'Ultimo salvataggio:'],
['Status dos Dados', 'Data status', 'Estado de los datos', 'État des données', 'Stato dei dati'],
['Sincronização entre aparelhos', 'Sync across devices', 'Sincronización entre dispositivos', 'Synchronisation entre appareils', 'Sincronizzazione tra dispositivi'],
['Sincronizado', 'Synced', 'Sincronizado', 'Synchronisé', 'Sincronizzato'],
['Dados atualizados', 'Data updated', 'Datos actualizados', 'Données mises à jour', 'Dati aggiornati'],
['Dados protegidos em dupla camada', 'Data protected in two layers', 'Datos protegidos en doble capa', 'Données protégées sur deux niveaux', 'Dati protetti su due livelli'],
['Camada rápida, acesso imediato', 'Fast layer, instant access', 'Capa rápida, acceso inmediato', 'Couche rapide, accès immédiat', 'Livello veloce, accesso immediato'],
['Camada resistente, sobrevive limpeza do iOS', 'Resilient layer, survives iOS cleanup', 'Capa resistente, sobrevive a la limpieza de iOS', 'Couche résistante, survit au nettoyage iOS', 'Livello resistente, sopravvive alla pulizia di iOS'],
['Fale conosco', 'Contact us', 'Contáctanos', 'Nous contacter', 'Contattaci'],
['Dúvida ou suporte', 'Question or support', 'Duda o soporte', 'Question ou support', 'Domanda o supporto'],
['Dúvida', 'Question', 'Duda', 'Question', 'Domanda'],
['Excluir minha conta e dados', 'Delete my account and data', 'Eliminar mi cuenta y datos', 'Supprimer mon compte et mes données', 'Elimina il mio account e i miei dati'],
['Sua mensagem', 'Your message', 'Tu mensaje', 'Votre message', 'Il tuo messaggio'],
['Dúvida, sugestão ou pedido de exclusão/portabilidade dos seus dados (LGPD)? Escreva aqui.', 'Question, suggestion or request to delete/export your data? Write here.', '¿Duda, sugerencia o solicitud de eliminación/portabilidad de tus datos? Escribe aquí.', 'Question, suggestion ou demande de suppression/portabilité de vos données ? Écrivez ici.', 'Domanda, suggerimento o richiesta di eliminazione/portabilità dei dati? Scrivi qui.'],
['Como instalar no iPhone', 'How to install on iPhone', 'Cómo instalar en iPhone', 'Comment installer sur iPhone', 'Come installare su iPhone'],
['Abra este arquivo no', 'Open this file in', 'Abre este archivo en', 'Ouvrez ce fichier dans', 'Apri questo file in'],
['(não no Chrome)', '(not in Chrome)', '(no en Chrome)', '(pas dans Chrome)', '(non in Chrome)'],
['Toque no ícone de', 'Tap the', 'Toca el icono de', 'Touchez l\'icône', 'Tocca l\'icona'],
['compartilhar', 'share icon', 'compartir', 'partager', 'condividi'],
['(quadrado com seta ↑)', '(square with ↑ arrow)', '(cuadrado con flecha ↑)', '(carré avec flèche ↑)', '(quadrato con freccia ↑)'],
['Toque em', 'Tap', 'Toca', 'Touchez', 'Tocca'],
['Adicionar à Tela de Início', 'Add to Home Screen', 'Añadir a pantalla de inicio', 'Sur l\'écran d\'accueil', 'Aggiungi alla schermata Home'],
['Plano Essencial: gratuito, com limites de uso.', 'Essential plan: free, with usage limits.', 'Plan Esencial: gratuito, con límites de uso.', 'Forfait Essentiel : gratuit, avec limites d\'usage.', 'Piano Essenziale: gratuito, con limiti di utilizzo.'],
['Arquivo inválido.', 'Invalid file.', 'Archivo no válido.', 'Fichier invalide.', 'File non valido.'],
['Email inválido.', 'Invalid email.', 'Correo no válido.', 'E-mail invalide.', 'Email non valida.'],
['Email não encontrado.', 'Email not found.', 'Correo no encontrado.', 'E-mail introuvable.', 'Email non trovata.'],
['Erro ao autenticar. Tente novamente.', 'Authentication error. Try again.', 'Error de autenticación. Inténtalo de nuevo.', 'Erreur d\'authentification. Réessayez.', 'Errore di autenticazione. Riprova.'],
['Escreva pelo menos um campo!', 'Fill in at least one field!', '¡Escribe al menos un campo!', 'Remplissez au moins un champ !', 'Compila almeno un campo!'],
['Este email já está cadastrado.', 'This email is already registered.', 'Este correo ya está registrado.', 'Cet e-mail est déjà enregistré.', 'Questa email è già registrata.'],
['Informe seu email para recuperar a senha.', 'Enter your email to recover your password.', 'Indica tu correo para recuperar la contraseña.', 'Entrez votre e-mail pour récupérer votre mot de passe.', 'Inserisci la tua email per recuperare la password.'],
['Informe seu email.', 'Enter your email.', 'Indica tu correo.', 'Entrez votre e-mail.', 'Inserisci la tua email.'],
['Informe seu nome.', 'Enter your name.', 'Indica tu nombre.', 'Entrez votre nom.', 'Inserisci il tuo nome.'],
['Informe um valor válido (0 se não tiver).', 'Enter a valid value (0 if none).', 'Indica un valor válido (0 si no tienes).', 'Entrez une valeur valide (0 si aucune).', 'Inserisci un valore valido (0 se non hai).'],
['Informe um valor válido.', 'Enter a valid value.', 'Indica un valor válido.', 'Entrez une valeur valide.', 'Inserisci un valore valido.'],
['Para criar a conta, aceite os Termos e a Política de Privacidade.', 'To create an account, accept the Terms and the Privacy Policy.', 'Para crear la cuenta, acepta los Términos y la Política de privacidad.', 'Pour créer un compte, acceptez les Conditions et la Politique de confidentialité.', 'Per creare l\'account, accetta i Termini e l\'Informativa sulla privacy.'],
['Preencha email e senha.', 'Fill in email and password.', 'Completa correo y contraseña.', 'Remplissez e-mail et mot de passe.', 'Compila email e password.'],
['Preencha os campos obrigatórios!', 'Fill in the required fields!', '¡Completa los campos obligatorios!', 'Remplissez les champs obligatoires !', 'Compila i campi obbligatori!'],
['Preencha os campos!', 'Fill in the fields!', '¡Completa los campos!', 'Remplissez les champs !', 'Compila i campi!'],
['Preencha todos os campos!', 'Fill in all fields!', '¡Completa todos los campos!', 'Remplissez tous les champs !', 'Compila tutti i campi!'],
['Preencha título e conteúdo!', 'Fill in title and content!', '¡Completa título y contenido!', 'Remplissez titre et contenu !', 'Compila titolo e contenuto!'],
['Senha com mínimo 6 caracteres.', 'Password must have at least 6 characters.', 'La contraseña debe tener al menos 6 caracteres.', 'Le mot de passe doit contenir au moins 6 caractères.', 'La password deve avere almeno 6 caratteri.'],
['Sem conexão. Verifique sua internet.', 'No connection. Check your internet.', 'Sin conexión. Revisa tu internet.', 'Pas de connexion. Vérifiez votre internet.', 'Nessuna connessione. Controlla la tua connessione.'],
['Tem certeza que deseja sair?', 'Are you sure you want to sign out?', '¿Seguro que quieres salir?', 'Voulez-vous vraiment vous déconnecter ?', 'Vuoi davvero uscire?'],
['Tem certeza? Todos os dados serão apagados!', 'Are you sure? All data will be deleted!', '¿Seguro? ¡Se borrarán todos los datos!', 'Êtes-vous sûr ? Toutes les données seront effacées !', 'Sei sicuro? Tutti i dati verranno cancellati!'],
['Email de recuperação enviado!', 'Recovery email sent!', '¡Correo de recuperación enviado!', 'E-mail de récupération envoyé !', 'Email di recupero inviata!'],
['Dia de descanso', 'Rest day', 'Día de descanso', 'Jour de repos', 'Giorno di riposo'],
['Atualizado em 08/12/2026.', 'Updated on 12/08/2026.'],
['Atualizada em 08/12/2026, conforme a Lei Geral de Proteção de Dados (LGPD).', 'Updated on 12/08/2026, in accordance with Brazil\'s General Data Protection Law (LGPD).'],
['1. O que é o app', '1. What the app is'], ['2. Conta e idade', '2. Account and age'], ['3. Planos e cobrança', '3. Plans and billing'], ['4. Uso aceitável', '4. Acceptable use'],
['5. Disponibilidade e responsabilidade', '5. Availability and liability'], ['6. Mudanças', '6. Changes'], ['7. Foro', '7. Jurisdiction'],
['1. Dados que tratamos', '1. Data we process'], ['2. Para que usamos', '2. What we use it for'], ['3. O que nunca pedimos', '3. What we never ask for'], ['4. Onde ficam os dados', '4. Where data is stored'],
['5. Seus direitos', '5. Your rights'], ['6. Menores de idade', '6. Minors'], ['7. Retenção e segurança', '7. Retention and security'], ['8. Alterações', '8. Changes'],
['O Life Intelligence é uma ferramenta de organização pessoal (finanças, hábitos, rotina, treino, diário e notas). Ele não é consultoria financeira, médica, nutricional nem psicológica. As decisões sobre seu dinheiro, treino e saúde são suas.', 'Life Intelligence is a personal organization tool (finance, habits, routine, workouts, journal and notes). It is not financial, medical, nutritional or psychological advice. Decisions about your money, training and health are yours.'],
['Você é responsável pelos dados que registra e pela segurança do seu acesso. Menores de 18 anos só podem usar o app com autorização de pai, mãe ou responsável legal. Não é permitido o uso por menores de 12 anos.', 'You are responsible for the data you enter and for the security of your access. Users under 18 may only use the app with permission from a parent or legal guardian. Use by children under 12 is not allowed.'],
['Plano Pro: pago, nas modalidades mensal, trimestral e anual, com acesso completo.', 'Pro plan: paid, monthly, quarterly or yearly, with full access.'],
['Os valores e as condições são os exibidos na aba Planos no momento da compra.', 'Prices and conditions are those shown in the Plans tab at the time of purchase.'],
['Cancelamento: você pode cancelar a qualquer momento; o acesso Pro segue até o fim do período já pago.', 'Cancellation: you may cancel at any time; Pro access continues until the end of the period already paid.'],
['Compras feitas pela internet têm direito de arrependimento em até 7 dias, conforme o Código de Defesa do Consumidor.', 'Online purchases have a 7-day right of withdrawal, under Brazil\'s Consumer Protection Code.'],
['Não use o app para fins ilegais, para tentar acessar dados de outras pessoas ou para prejudicar o funcionamento do serviço. Contas que violem isso podem ser suspensas.', 'Do not use the app for illegal purposes, to try to access other people\'s data or to harm the service. Accounts that violate this may be suspended.'],
['Trabalhamos para manter o app estável e seus dados protegidos, mas ele é oferecido no estado em que está, sem garantia de funcionamento ininterrupto. Mantenha o backup em dia (botão Backup). Na máxima extensão permitida em lei, não respondemos por perdas indiretas decorrentes do uso do app.', 'We work to keep the app stable and your data protected, but it is provided as is, with no guarantee of uninterrupted operation. Keep your backup up to date (Backup button). To the extent permitted by law, we are not liable for indirect losses arising from use of the app.'],
['Podemos atualizar estes termos e os planos. Mudanças relevantes serão avisadas no app.', 'We may update these terms and plans. Relevant changes will be announced in the app.'],
['Aplica-se a lei brasileira, com foro no domicílio do consumidor.', 'Brazilian law applies, with jurisdiction at the consumer\'s place of residence.'],
['Cadastro: nome, e-mail e foto de perfil (no login com Google).', 'Sign-up: name, email and profile photo (with Google login).'],
['Conteúdo que você cria: renda, despesas, dívidas, hábitos, treinos, rotina, diário, notas e demais registros.', 'Content you create: income, expenses, debts, habits, workouts, routine, journal, notes and other records.'],
['Dados técnicos básicos de acesso, gerados pelo provedor de autenticação.', 'Basic technical access data, generated by the authentication provider.'],
['Para operar o app, sincronizar seus dados entre aparelhos, liberar o plano contratado e dar suporte. Não vendemos seus dados e não os usamos para publicidade de terceiros.', 'To run the app, sync your data across devices, unlock your plan and provide support. We do not sell your data or use it for third-party advertising.'],
['Nunca peça ou informe senhas de banco, números de cartão ou documentos no app. Use apenas valores e descrições.', 'Never enter bank passwords, card numbers or documents in the app. Use only amounts and descriptions.'],
['Em servidores do Google (Firebase), com acesso restrito: cada conta só lê e grava os próprios dados. Parte dos dados também fica no seu aparelho para funcionar offline.', 'On Google servers (Firebase), with restricted access: each account can only read and write its own data. Some data is also kept on your device to work offline.'],
['Você pode pedir acesso, correção, portabilidade e exclusão dos seus dados, e revogar o consentimento. O botão Backup exporta seus dados. Para exclusão da conta, use o formulário Fale conosco na aba Config (tipo: Excluir minha conta e dados).', 'You may request access, correction, portability and deletion of your data, and withdraw consent. The Backup button exports your data. To delete your account, use the Contact us form in the Settings tab (type: Delete my account and data).'],
['O tratamento de dados de adolescentes (12 a 17 anos) depende de consentimento específico de pai, mãe ou responsável, que você declara ter ao criar a conta.', 'Processing of teenagers\' data (ages 12 to 17) requires specific consent from a parent or guardian, which you declare you have when creating the account.'],
['Mantemos os dados enquanto a conta existir. Adotamos medidas técnicas razoáveis de segurança, mas nenhum sistema é totalmente imune a falhas.', 'We keep data while the account exists. We apply reasonable technical security measures, but no system is completely immune to failure.'],
['Se esta política mudar de forma relevante, avisaremos no app.', 'If this policy changes significantly, we will tell you in the app.'],
['Equivale a R$13,32/mês. Economia de 33%.', 'Equals R$13.32/month. Save 33%.', 'Equivale a R$13,32/mes. Ahorro del 33%.', 'Équivaut à R$13,32/mois. Économie de 33 %.', 'Equivale a R$13,32/mese. Risparmio del 33%.'],
['Equivale a R$16,63/mês. Economia de 16%.', 'Equals R$16.63/month. Save 16%.', 'Equivale a R$16,63/mes. Ahorro del 16%.', 'Équivaut à R$16,63/mois. Économie de 16 %.', 'Equivale a R$16,63/mese. Risparmio del 16%.']
];
var MAP = {};
D.forEach(function (r) { MAP[r[0]] = r; });
var NORM = {};
Object.keys(MAP).forEach(function (k) { NORM[stripPre(k).toLowerCase()] = MAP[k]; });
function stripPre(s) { return s.replace(/^[^\p{L}\p{N}"(]+/u, '').replace(/[\p{Extended_Pictographic}️→\s]+$/u, ''); }
var lang = 'pt';
function pick(r) { var i = IDX[lang]; return (i && r[i]) || r[1] || r[0]; }
var RULES = [
[/^(Bom dia|Boa tarde|Boa noite), (.*)\.$/, function (m) { return tr(m[1]) + ', ' + m[2] + '.'; }],
[/^(\d+) de (\d+) tarefas$/, function (m) { return m[1] + ' / ' + m[2] + ' ' + ({ en: 'tasks', es: 'tareas', fr: 'tâches', it: 'attività' })[lang]; }],
[/^(\d+) dias?$/, function (m) { return m[1] + ' ' + ({ en: 'days', es: 'días', fr: 'jours', it: 'giorni' })[lang]; }],
[/^(\d+) cadastrada\(s\) · (\d+) paga\(s\) no mês$/, function (m) { return m[1] + ' ' + tr('cadastrada(s)') + ' · ' + m[2] + ' ' + tr('paga(s) no mês'); }],
[/^Último save: (.*)$/, function (m) { return tr('Último save:') + ' ' + m[1]; }],
[/^(Escola|Estudo|Treino|Foco|Lazer|Sono|Social|Outro) (\d+,\d)h$/, function (m) { return tr(m[1]) + ' ' + (lang === 'pt' ? m[2] : m[2].replace(',', ['en'].indexOf(lang) >= 0 ? '.' : ',')) + 'h'; }],
[/^Você planejou pouco sono \((.*?)h por dia\)\. Dormir bem rende mais que estudar até tarde\.$/, function (m) {
return ({ en: 'You planned little sleep (' + m[1] + 'h a day). Sleeping well pays off more than studying late.', es: 'Planificaste poco sueño (' + m[1] + ' h al día). Dormir bien rinde más que estudiar hasta tarde.', fr: 'Vous avez prévu peu de sommeil (' + m[1] + ' h par jour). Bien dormir rapporte plus que travailler tard.', it: 'Hai pianificato poco sonno (' + m[1] + ' h al giorno). Dormire bene rende più che studiare fino a tardi.' })[lang]; }],
[/^([^\s,]+-feira|sábado|domingo), (\d+) de ([^\s]+)$/, function (m) {
var meses = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'], mi = meses.indexOf(m[3]);
if (mi < 0) return null; var d = new Date(new Date().getFullYear(), mi, +m[2]);
try { return new Intl.DateTimeFormat(lang, { weekday: 'long', day: 'numeric', month: 'long' }).format(d); } catch (e) { return null; } }],
[/^(\d+) ([^\s\d]+) – (\d+)$/, function (m) { var ab = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'], mi = ab.indexOf(m[2]); if (mi < 0) return null;
try { return new Intl.DateTimeFormat(lang, { month: 'short' }).format(new Date(2020, mi, 1)).replace('.', '') + ' ' + m[1] + ' – ' + m[3]; } catch (e) { return null; } }]
];
function tr(s) {
if (lang === 'pt' || !s) return s;
var t = s.trim(); if (!t) return s;
var r = MAP[t];
if (!r) {
var core = stripPre(t).toLowerCase();
r = NORM[core];
if (r) {
var pre = (t.match(/^[^\p{L}\p{N}"(]+/u) || [''])[0], suf = (t.match(/[\p{Extended_Pictographic}️→\s]+$/u) || [''])[0];
return s.replace(t, pre + pick(r) + suf);
}
for (var i = 0; i < RULES.length; i++) { var m = t.match(RULES[i][0]); if (m) { var o = RULES[i][1](m); if (o) return s.replace(t, o); } }
return s;
}
return s.replace(t, pick(r));
}
var orig = new WeakMap(), setTo = new WeakMap(), AT = ['placeholder', 'title', 'aria-label'], busy = false;
function doText(n) {
var cur = n.nodeValue, last = setTo.get(n);
if (last !== undefined && cur === last) return;
if (!/[A-Za-zÀ-ú]/.test(cur)) return;
orig.set(n, cur);
var out = tr(cur);
if (out !== cur) { setTo.set(n, out); n.nodeValue = out; } else setTo.delete(n);
}
function doEl(el) {
if (!el.getAttribute) return;
AT.forEach(function (a) {
var v = el.getAttribute(a); if (!v) return;
var key = '_li_' + a, o = el[key];
if (o && el.getAttribute(a) === el['_li_o_' + a]) { } else { o = v; el[key] = v; }
var out = lang === 'pt' ? el[key] : tr(el[key]);
if (out !== v) { el['_li_o_' + a] = out; el.setAttribute(a, out); } else el['_li_o_' + a] = v;
});
}
function walk(root) {
if (!root) return;
if (root.nodeType === 3) { if (!skip(root.parentNode)) doText(root); return; }
if (root.nodeType !== 1 || skip(root)) return;
doEl(root);
var w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, null), n;
while ((n = w.nextNode())) { if (n.nodeType === 3) { if (!skip(n.parentNode)) doText(n); } else if (!skip(n)) doEl(n); }
}
function skip(el) { return !el || /^(SCRIPT|STYLE|TEXTAREA|CODE)$/.test(el.tagName) || (el.closest && el.closest('[data-notr]')); }
var mo = new MutationObserver(function (list) {
if (busy) return; busy = true;
try { list.forEach(function (m) {
if (m.type === 'characterData') { if (!skip(m.target.parentNode)) doText(m.target); }
else if (m.type === 'attributes') doEl(m.target);
else m.addedNodes.forEach(walk);
}); } finally { busy = false; }
mo.takeRecords();
});
function start() { mo.observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: AT }); }
function restoreAll(root) {
var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n;
while ((n = w.nextNode())) { var o = orig.get(n); if (o !== undefined && n.nodeValue === setTo.get(n)) { n.nodeValue = o; } setTo.delete(n); }
root.querySelectorAll('*').forEach(function (el) { AT.forEach(function (a) { if (el['_li_' + a] && el.getAttribute(a) === el['_li_o_' + a]) el.setAttribute(a, el['_li_' + a]); }); });
}
function setLang(l, silent) {
if (!LANGS[l]) l = 'pt';
mo.disconnect(); busy = true;
restoreAll(document.body);
lang = l; document.documentElement.lang = ({ pt: 'pt-BR', en: 'en', es: 'es', fr: 'fr', it: 'it' })[l];
try { localStorage.setItem('li_lang', l); } catch (e) {}
walk(document.body); busy = false; start();
var sel = document.getElementById('liLang'); if (sel) sel.value = l;
if (!silent && typeof window.renderAll === 'function') { try { window.renderAll(); } catch (e) {} }
}
['alert', 'confirm', 'prompt'].forEach(function (f) {
var o = window[f]; if (!o) return;
window[f] = function (msg) { var a = Array.prototype.slice.call(arguments); if (typeof msg === 'string') a[0] = trMsg(msg); return o.apply(window, a); };
});
function trMsg(m) { var out = tr(m); if (out !== m) return out; var parts = m.split(/(?<=[.!?])\s+/); if (parts.length > 1) return parts.map(function (p) { return tr(p); }).join(' '); return m; }
function ui() {
if (document.getElementById('liLang')) return;
var css = document.createElement('style');
css.textContent = '#liLangWrap{position:fixed;left:12px;bottom:12px;z-index:9990;background:var(--surface,#0e0e0e);border:1px solid var(--border,rgba(255,255,255,.1));border-radius:999px;padding:2px 4px 2px 10px;display:flex;align-items:center;gap:4px;font-family:var(--mono,monospace);font-size:.7rem;color:var(--muted,#80807b)}' +
'#liLang{background:transparent;border:none;color:var(--text,#f2f2ee);font-family:inherit;font-size:.72rem;padding:7px 6px;cursor:pointer;outline:none;max-width:110px}' +
'#liLang option{background:#0e0e0e;color:#f2f2ee}' +
'@media(max-width:600px){#liLangWrap{bottom:72px;left:8px}}';
document.head.appendChild(css);
var w = document.createElement('div'); w.id = 'liLangWrap'; w.setAttribute('data-notr', '');
w.innerHTML = '<span aria-hidden="true">🌐</span><select id="liLang" aria-label="Language">' + Object.keys(LANGS).map(function (k) { return '<option value="' + k + '">' + LANGS[k] + '</option>'; }).join('') + '</select>';
document.body.appendChild(w);
document.getElementById('liLang').addEventListener('change', function (e) { setLang(e.target.value); });
}
function init() {
var saved = null; try { saved = localStorage.getItem('li_lang'); } catch (e) {}
var nav = ((navigator.language || 'pt').slice(0, 2)).toLowerCase();
var first = saved || (LANGS[nav] && nav !== 'pt' ? nav : 'pt');
ui(); start();
setLang(first, true);
}
window.LI18N = { set: setLang, tr: tr, langs: LANGS, get: function () { return lang; } };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
