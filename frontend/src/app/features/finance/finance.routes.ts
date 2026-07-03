import { Routes } from '@angular/router';
import { JournalComponent } from './journal/journal.component';
import { JournalAddComponent } from './journal/journal-add.component';
import { ReceiptComponent } from './receipt/receipt.component';
import { ReceiptAddComponent } from './receipt/receipt-add.component';
import { PaymentComponent } from './payment/payment.component';
import { PaymentAddComponent } from './payment/payment-add.component';
import { ContraComponent } from './contra/contra.component';
import { ContraAddComponent } from './contra/contra-add.component';
import { LedgerComponent } from './ledger/ledger.component';
import { LedgerAddComponent } from './ledger/ledger-add.component';
import { GroupWiseBalanceComponent } from './group-wise-balance/group-wise-balance.component';
import { GroupWiseBalanceAddComponent } from './group-wise-balance/group-wise-balance-add.component';

export const FINANCE_ROUTES: Routes = [
  { path: 'journal', component: JournalComponent },
  { path: 'journal/add', component: JournalAddComponent },
  { path: 'receipt', component: ReceiptComponent },
  { path: 'receipt/add', component: ReceiptAddComponent },
  { path: 'payment', component: PaymentComponent },
  { path: 'payment/add', component: PaymentAddComponent },
  { path: 'contra', component: ContraComponent },
  { path: 'contra/add', component: ContraAddComponent },
  { path: 'ledger', component: LedgerComponent },
  { path: 'ledger/add', component: LedgerAddComponent },
  { path: 'group-wise-balance', component: GroupWiseBalanceComponent },
  { path: 'group-wise-balance/add', component: GroupWiseBalanceAddComponent },
];
