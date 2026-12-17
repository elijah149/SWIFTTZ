import { more as M } from "@/lib/learn/en";
import type { LessonExtra } from "@/lib/learn/types";

export const more: LessonExtra = {
  "bk-what": M(
    "Bookkeeping is recording every financial transaction accurately and on time; accounting uses those records to prepare reports, analyse and advise. Good books answer basic but vital questions: how much did we sell, what did we spend, who owes us, whom do we owe, how much cash do we really have and are we making a profit? Without records, decisions are guesses and loans, tenders and tax filing become difficult.",
    "A mama lishe running two food stalls starts writing daily sales and expenses. After one month she sees that one stall makes most of the profit while the other only covers costs, and moves her best cook to the busy location.",
    [
      ["Transaction", "Any event involving money: a sale, purchase, payment or receipt"],
      ["Bookkeeping", "Recording transactions systematically"],
      ["Accounting", "Summarising, analysing and reporting financial information"],
    ],
    "Separate business and personal money from day one. Mixing them is the most common reason small business records become useless.",
  ),
  "bk-documents": M(
    "Source documents are the evidence behind each record: sales receipts, invoices, delivery notes, purchase orders, payment vouchers, bank statements and mobile money statements. Each record in the books should point to a document number so it can be checked later. Electronic Fiscal Device (EFD) receipts are required for many Tanzanian businesses and support both sales records and tax compliance.",
    "A hardware shop numbers every payment voucher and staples the supplier invoice behind it. When the owner checks a large payment months later, he finds the evidence in seconds.",
    [
      ["Invoice", "A document requesting payment for goods or services"],
      ["Receipt", "Proof that payment was received"],
      ["Voucher", "Internal document approving a payment"],
    ],
    "Photograph receipts and save them in dated folders. Paper fades and gets lost; a backup protects your records.",
  ),
  "bk-categories": M(
    "A chart of accounts is the list of categories used to classify transactions: income (sales, service fees), cost of sales (stock purchases), operating expenses (rent, salaries, transport, utilities, airtime, marketing), assets (cash, equipment, stock), liabilities (loans, supplier balances) and equity (owner's capital). Consistent categories make reports meaningful because similar items are always grouped the same way.",
    "A salon records 'hair products', 'electricity' and 'rent' consistently. Its monthly report shows product costs rising faster than sales, prompting the owner to negotiate a better supplier price.",
    [
      ["Chart of accounts", "The organised list of categories for transactions"],
      ["Operating expense", "A regular cost of running the business"],
      ["Account code", "A number identifying each category, e.g. 6100 Rent"],
    ],
    "Keep the list short. Fifteen to twenty-five categories are enough for most small businesses.",
  ),
  "bk-cashbook": M(
    "The cash book records money in and money out in date order, with a running balance after each line. A two-column version separates cash and bank (or mobile money). The running balance should always match the money you can physically count or see in the account. If it does not, something was not recorded or was recorded wrongly, and you should find out the same day.",
    "A boutique's cash book shows TSh 245,000, but the drawer holds TSh 225,000. Checking the day's entries reveals a TSh 20,000 transport payment that was never written down.",
    [
      ["Running balance", "Balance after each transaction: previous + in − out"],
      ["Opening balance", "Money at the start of the period"],
      ["Cash count", "Physically counting money to verify the record"],
    ],
    "In Excel use =previous_balance + in − out in the balance column and fill down. Never type balances by hand.",
  ),
  "bk-sales": M(
    "A daily sales record captures date, item or service, quantity, price, total, payment method and customer (for credit sales). Summing by day, product and payment method reveals best sellers, busy days and how much is paid by cash versus mobile money. Daily totals should be reconciled with cash in the drawer, mobile money statements and EFD Z-reports.",
    "A pharmacy summarises sales by product category every week. It discovers that baby products sell strongly on weekends and increases stock before Friday.",
    [
      ["Z-report", "The end-of-day total printed by an EFD machine"],
      ["Credit sale", "A sale where the customer pays later"],
      ["SUMIF", "Excel function adding values that meet a condition"],
    ],
    "Record sales as they happen or at the end of each shift. Memory at the end of the week is unreliable.",
  ),
  "bk-mobile-money": M(
    "Mobile money is central to Tanzanian business. Record each incoming payment with date, amount, sender, reference and purpose, and each outgoing payment including transaction fees. Download or export statements regularly and match them with your records. Transaction charges and withdrawal fees are business expenses and should have their own category.",
    "A delivery business receives 40 M-Pesa and Airtel Money payments a day. Using the payer's name and order number as reference, staff can match every payment to an order and quickly spot fake confirmation SMS messages.",
    [
      ["Merchant/till number", "A business number for receiving payments"],
      ["Transaction fee", "Charge deducted by the mobile money provider"],
      ["Statement", "Official list of all transactions in a period"],
    ],
    "Confirm payments in the official app or statement, not from an SMS a customer forwards. Fake SMS scams are common.",
  ),
  "bk-petty-cash": M(
    "Petty cash covers small, frequent expenses such as transport, tea, stamps or small repairs. The imprest system gives a fixed float (for example TSh 100,000). Each payment needs a voucher with a receipt. When the float runs low, totals are checked against vouchers and the box is topped up by exactly the amount spent, so cash plus vouchers always equals the float.",
    "An office with a TSh 50,000 float has TSh 12,000 left and vouchers totalling TSh 38,000. The accountant reimburses TSh 38,000, restoring the float and recording each expense category.",
    [
      ["Imprest", "A fixed petty cash float topped up to the same amount"],
      ["Petty cash voucher", "Signed form supporting a small payment"],
      ["Custodian", "The person responsible for the petty cash box"],
    ],
    "Count petty cash at unexpected times. Surprise checks discourage misuse.",
  ),
  "bk-excel-setup": M(
    "A good bookkeeping workbook separates input sheets (cash book, sales, expenses, stock) from output sheets (summaries, reports, dashboard). Use Excel Tables for each list so formulas extend automatically, data validation for categories and payment methods, consistent date formats and one row per transaction. Protect formula cells and keep a monthly backup copy.",
    "A small shop uses tabs named Settings, Cashbook, Sales, Expenses, Stock and Report. The report uses SUMIFS to read the input tabs, so it updates automatically whenever new transactions are entered.",
    [
      ["Excel Table", "A structured range that expands automatically (Ctrl+T)"],
      ["Data validation", "Restricting input to a list or range"],
      ["Input vs output sheet", "Where data is entered vs where it is reported"],
    ],
    "Never merge cells in data sheets. Merged cells break sorting, filtering and formulas.",
  ),
  "bk-double-entry": M(
    "Double entry records every transaction in at least two accounts so total debits equal total credits. The accounting equation, Assets = Liabilities + Equity, stays balanced. For example, buying stock for cash increases stock (asset, debit) and decreases cash (asset, credit). Even if you use a simple cash book, thinking in double entry helps you understand where money comes from and where it goes.",
    "A business takes a TSh 2,000,000 bank loan. Cash increases (debit) and loans payable increases (credit). The owner sees that more cash does not mean more profit, because the money must be repaid.",
    [
      ["Debit", "Left side entry: increases assets and expenses"],
      ["Credit", "Right side entry: increases liabilities, equity and income"],
      ["Trial balance", "A list of account balances to check debits equal credits"],
    ],
    "Remember DEAD CLIC: Debits increase Expenses, Assets, Drawings; Credits increase Liabilities, Income, Capital.",
  ),
  "bk-invoices": M(
    "An invoice must show business name and TIN where applicable, invoice number, date, customer details, item descriptions, quantities, prices, totals, payment terms and payment details. Unpaid invoices are debtors (accounts receivable). An aged debtors report groups balances by age (0–30, 31–60, 61–90, over 90 days) so you can follow up early. Older debts are harder to collect.",
    "A printing company invoices schools on 30-day terms. Its aged debtors report shows three schools over 60 days; polite reminders and phone calls recover most of the money before the next term.",
    [
      ["Debtor", "A customer who owes the business money"],
      ["Payment terms", "When payment is due, e.g. 'Net 30'"],
      ["Aged debtors", "Report of unpaid invoices grouped by age"],
    ],
    "Send invoices immediately after delivery. Every day of delay pushes back the day you get paid.",
  ),
  "bk-creditors": M(
    "Creditors (accounts payable) are suppliers you owe. Track supplier name, invoice number, date, amount, due date and payments made. Paying on time builds trust and can earn discounts; paying too early can strain cash flow. A creditors schedule helps plan payments around expected cash inflows and avoid missing due dates.",
    "A restaurant gets 14 days' credit from its meat supplier. By tracking due dates it pays exactly on day 14, keeping cash available for weekend purchases while maintaining a good relationship.",
    [
      ["Creditor", "A supplier the business owes money to"],
      ["Due date", "Date a payment must be made"],
      ["Early payment discount", "Price reduction for paying before the due date"],
    ],
    "Ask suppliers for statements monthly and match them with your records to catch missing invoices or errors.",
  ),
  "bk-stock": M(
    "Stock records track quantities received, sold and on hand, and their cost. Perpetual systems update after every movement; periodic systems count stock at intervals. Valuation methods such as FIFO (first in, first out) and weighted average determine the cost of goods sold. Regular physical counts reveal losses from theft, damage or expiry, called shrinkage.",
    "A cosmetics shop counts its stock monthly. Records show 50 lotions but only 44 are on the shelf; investigation finds expired items thrown away without being recorded, and a new procedure fixes it.",
    [
      ["FIFO", "Oldest stock is assumed sold first"],
      ["Reorder level", "Quantity at which to order more stock"],
      ["Shrinkage", "Stock lost to theft, damage or errors"],
    ],
    "Set a reorder level for fast-selling items so you never lose sales because the shelf is empty.",
  ),
  "bk-cogs": M(
    "Cost of goods sold (COGS) is the cost of the items actually sold in a period: opening stock + purchases − closing stock. Gross profit = sales − COGS, and gross margin = gross profit ÷ sales. Gross margin shows whether prices are high enough to cover product costs; operating expenses are then paid from gross profit.",
    "A shop sells TSh 5,000,000 in a month. Opening stock is 2,000,000, purchases 3,200,000 and closing stock 1,800,000, so COGS is 3,400,000 and gross profit 1,600,000 (32% margin).",
    [
      ["COGS", "Opening stock + purchases − closing stock"],
      ["Gross profit", "Sales − COGS"],
      ["Gross margin", "Gross profit ÷ sales × 100"],
    ],
    "Count closing stock carefully. An error in closing stock changes COGS and profit by exactly the same amount.",
  ),
  "bk-pricing": M(
    "Pricing must cover product cost, a share of overheads and profit, while staying acceptable to customers. Markup is profit as a percentage of cost; margin is profit as a percentage of selling price. A 50% markup is only a 33.3% margin. Value-based pricing considers what customers are willing to pay, and competitor prices set practical limits.",
    "A tailor's shirt costs TSh 12,000 in fabric and labour. With a 50% markup the price is TSh 18,000, giving a 33% margin. Custom designs, which customers value more, are priced higher.",
    [
      ["Markup", "Profit ÷ cost × 100"],
      ["Margin", "Profit ÷ price × 100"],
      ["Overheads", "Costs not tied to one product, e.g. rent"],
    ],
    "Price = cost ÷ (1 − target margin). For a 40% margin on a TSh 6,000 cost: 6,000 ÷ 0.6 = TSh 10,000.",
  ),
  "bk-bank-rec": M(
    "A reconciliation compares your cash book with the bank or mobile money statement and explains every difference. Common reasons include unpresented cheques, deposits in transit, bank charges not yet recorded, interest and errors. After adjusting for these, both balances should agree. Monthly reconciliations catch fraud and mistakes early.",
    "A school's cash book shows TSh 8,450,000 while the bank shows TSh 8,520,000. A TSh 90,000 cheque not yet presented and TSh 20,000 of bank charges explain the difference.",
    [
      ["Unpresented cheque", "A cheque issued but not yet cleared by the bank"],
      ["Deposit in transit", "Money recorded but not yet shown on the statement"],
      ["Bank charges", "Fees deducted by the bank"],
    ],
    "Reconcile every month without exception. A three-month backlog takes far longer than three one-month reconciliations.",
  ),
  "bk-payroll": M(
    "Payroll calculates gross pay, statutory deductions and net pay for each employee. In Tanzania this typically includes PAYE income tax, social security contributions (e.g. NSSF), and employer contributions such as SDL and WCF where applicable. Rates and thresholds change, so always check current rules from TRA and the relevant funds. Keep payslips and remit deductions by the due dates.",
    "A small company keeps a payroll sheet with each employee's gross salary, deductions and net pay, and saves payment confirmations. When an employee applies for a loan, the company issues accurate salary letters quickly.",
    [
      ["Gross pay", "Total earnings before deductions"],
      ["PAYE", "Pay As You Earn income tax deducted from salaries"],
      ["Net pay", "Amount the employee receives after deductions"],
    ],
    "Late remittance of payroll deductions attracts penalties. Put the due dates in a calendar with reminders.",
  ),
  "bk-assets": M(
    "Non-current assets such as computers, machines, furniture and vehicles are used for more than a year. Their cost is spread over their useful life through depreciation. Straight-line depreciation = (cost − residual value) ÷ useful life. A fixed asset register lists each asset, date bought, cost, location, depreciation and net book value, which helps insurance, audits and replacement planning.",
    "A cyber café buys 10 computers for TSh 8,000,000 with an expected life of 4 years and no residual value. Annual depreciation is TSh 2,000,000, which reduces reported profit even though no cash is paid each year.",
    [
      ["Depreciation", "Allocation of an asset's cost over its useful life"],
      ["Net book value", "Cost minus accumulated depreciation"],
      ["Asset register", "A list of all long-term assets and their details"],
    ],
    "Save money for replacements. Depreciation reminds you that equipment wears out and will need replacing.",
  ),
  "bk-pl": M(
    "The income statement (profit and loss) summarises performance over a period: revenue − cost of sales = gross profit; gross profit − operating expenses = operating profit; after interest and tax comes net profit. Comparing months or years and calculating each line as a percentage of sales shows trends and problem areas.",
    "A bakery's P&L shows sales up 15% but net profit down. Analysis reveals flour and gas costs rose faster than prices, so the owner adjusts prices and reduces waste.",
    [
      ["Revenue", "Income from sales or services"],
      ["Operating profit", "Gross profit − operating expenses"],
      ["Net profit", "Profit after all expenses, interest and tax"],
    ],
    "Profit is not cash. A profitable business can still run out of cash if customers pay late or stock builds up.",
  ),
  "bk-balance-sheet": M(
    "The balance sheet shows financial position at a date: assets (what the business owns), liabilities (what it owes) and equity (the owner's stake). Assets = liabilities + equity. Current assets and liabilities are short-term (within a year). The balance sheet answers questions such as 'can we pay our short-term bills?' and 'how much is financed by debt?'.",
    "A lender reviewing a shop's balance sheet sees current assets of TSh 6 million against current liabilities of TSh 2 million, indicating the shop can meet short-term obligations.",
    [
      ["Current asset", "Cash or items expected to turn into cash within a year"],
      ["Liability", "An amount the business owes"],
      ["Equity", "Owner's capital plus retained profits"],
    ],
    "If your balance sheet does not balance, check the cash book, closing stock and opening balances first.",
  ),
  "bk-cashflow": M(
    "Cash flow shows actual money moving in and out. A cash flow statement groups flows into operating, investing and financing activities. A cash forecast projects the next weeks or months to spot shortages before they happen, allowing time to collect debts, delay purchases or arrange finance. Seasonal businesses especially need forecasts.",
    "A school supplies shop forecasts cash for the year and sees a shortage in November, before the January rush. It arranges supplier credit early instead of facing an emergency.",
    [
      ["Cash inflow", "Money received"],
      ["Cash outflow", "Money paid out"],
      ["Cash forecast", "Projection of future cash balances"],
    ],
    "Update the forecast weekly with actual figures. A forecast you never update quickly becomes fiction.",
  ),
  "bk-budget": M(
    "A budget is a financial plan for a period. Variance analysis compares actual results with the budget: a favourable variance improves profit (higher sales, lower costs), an adverse variance reduces it. Investigate large variances and ask why: price changes, volume changes, waste, errors or one-off events. Budgets help control costs and set targets.",
    "A restaurant budgets TSh 1,200,000 for gas but spends TSh 1,500,000. Investigation reveals a leaking cylinder valve; fixing it saves money every month.",
    [
      ["Budget", "A planned amount of income or expense"],
      ["Variance", "Actual − budget"],
      ["Favourable / adverse", "Variance that helps / hurts profit"],
    ],
    "Use percentage variances too. A TSh 50,000 overspend matters more on a 100,000 budget than on a 5,000,000 one.",
  ),
  "bk-break-even": M(
    "Break-even is the point where total revenue equals total costs, so profit is zero. Break-even units = fixed costs ÷ contribution per unit, where contribution = selling price − variable cost per unit. Margin of safety shows how far sales can fall before losses begin. Break-even analysis helps set prices, sales targets and decide whether a new product or branch is viable.",
    "A juice stand has fixed costs of TSh 600,000 a month. Each cup sells for 1,500 with variable costs of 700, giving TSh 800 contribution. It must sell 750 cups a month (about 25 a day) to break even.",
    [
      ["Fixed cost", "Cost that does not change with sales volume, e.g. rent"],
      ["Variable cost", "Cost that rises with each unit sold"],
      ["Contribution", "Price − variable cost per unit"],
    ],
    "Lowering fixed costs reduces the break-even point. A cheaper location can matter more than a higher price.",
  ),
  "bk-ratios": M(
    "Ratios turn numbers into insights. Profitability: gross margin, net margin. Liquidity: current ratio (current assets ÷ current liabilities), quick ratio. Efficiency: stock days, debtor days. Leverage: debt-to-equity. Compare ratios over time and with similar businesses; a single ratio rarely tells the full story.",
    "A wholesaler's debtor days rise from 25 to 55. Even though sales grew, cash is tied up in customers, so the company tightens credit terms and offers a small discount for early payment.",
    [
      ["Current ratio", "Current assets ÷ current liabilities"],
      ["Debtor days", "Debtors ÷ credit sales × 365"],
      ["Net margin", "Net profit ÷ sales × 100"],
    ],
    "Track three or four ratios monthly in your dashboard rather than calculating many once a year.",
  ),
  "bk-tax": M(
    "Tanzanian businesses typically need a TIN, a business licence and, depending on size and sector, may deal with income tax, presumptive tax for small businesses, VAT registration above the threshold, withholding taxes, payroll taxes, EFD receipts and local levies. Rates and thresholds change through Finance Acts, so confirm current rules with TRA or a tax adviser. Good records make filing easier and defend you during audits.",
    "A growing retailer approaching the VAT threshold consults a tax adviser, registers on time and upgrades its EFD records, avoiding penalties that hit a competitor who ignored the rules.",
    [
      ["TIN", "Taxpayer Identification Number"],
      ["EFD", "Electronic Fiscal Device for issuing receipts"],
      ["Presumptive tax", "Simplified tax for small businesses based on turnover"],
    ],
    "This lesson builds awareness, not tax advice. For filings and decisions, check with TRA or a qualified tax practitioner.",
  ),
  "bk-close": M(
    "Month-end close is a checklist that makes records complete and reliable: record all transactions, reconcile cash, bank and mobile money, count stock, review debtors and creditors, record depreciation and accruals, check for errors and produce reports. Internal controls such as segregation of duties, authorisation limits, numbered documents and regular reviews reduce errors and fraud.",
    "A small company separates duties: one person receives cash, another records it and the owner reviews the reconciliation. A discrepancy is caught within days instead of months.",
    [
      ["Accrual", "Expense or income recorded in the period it relates to"],
      ["Segregation of duties", "Splitting tasks so one person cannot control a whole process"],
      ["Close checklist", "Ordered list of month-end tasks"],
    ],
    "Aim to close each month within five working days. Fresh numbers are far more useful for decisions.",
  ),
  "bk-dashboard": M(
    "A financial dashboard shows key numbers on one screen: sales, gross margin, expenses, net profit, cash balance, debtors, top products and trends. In Excel, build it from summary formulas (SUMIFS, AVERAGEIFS), charts and conditional formatting that highlights problems. Keep it simple, update it automatically from the input sheets and review it weekly.",
    "An owner opens the dashboard every Monday: sales are up, cash is healthy, but debtors are growing. One chart tells her where to focus that week.",
    [
      ["KPI", "Key performance indicator"],
      ["Sparkline", "A tiny chart inside a cell showing a trend"],
      ["Conditional formatting", "Automatic colours based on rules"],
    ],
    "Show comparisons, such as this month vs last month or actual vs budget. A number alone rarely tells you whether it is good or bad.",
  ),
};
