/**
 * Calculates minimal "who owes whom" settlements from a trip's members and expenses.
 */
function calculateSettlements(members = [], expenses = [], settledRecords = []) {
  const balances = {};
  members.forEach((m) => {
    balances[m.id] = 0;
  });

  expenses.forEach((exp) => {
    const payer = exp.paidBy;
    if (balances[payer] === undefined) balances[payer] = 0;
    balances[payer] += Number(exp.amount) || 0;

    if (exp.splits && exp.splits.length > 0) {
      exp.splits.forEach((s) => {
        if (balances[s.memberId] === undefined) balances[s.memberId] = 0;
        balances[s.memberId] -= Number(s.amount) || 0;
      });
    } else if (members.length > 0) {
      const share = (Number(exp.amount) || 0) / members.length;
      members.forEach((m) => {
        balances[m.id] -= share;
      });
    }
  });

  const debtors = [];
  const creditors = [];

  Object.entries(balances).forEach(([memberId, balance]) => {
    const rounded = Math.round(balance * 100) / 100;
    if (rounded < -0.01) {
      debtors.push({ memberId, amount: Math.abs(rounded) });
    } else if (rounded > 0.01) {
      creditors.push({ memberId, amount: rounded });
    }
  });

  const settlements = [];
  let i = 0;
  let j = 0;

  while (i < debtors.length && j < creditors.length) {
    const debtor = debtors[i];
    const creditor = creditors[j];
    const amount = Math.round(Math.min(debtor.amount, creditor.amount) * 100) / 100;

    if (amount > 0) {
      const existing = settledRecords.find(
        (r) => r.from === debtor.memberId && r.to === creditor.memberId && Math.abs(r.amount - amount) < 0.05
      );
      settlements.push({
        id: `${debtor.memberId}-${creditor.memberId}`,
        from: debtor.memberId,
        to: creditor.memberId,
        amount,
        settled: existing ? existing.settled : false
      });
    }

    debtor.amount -= amount;
    creditor.amount -= amount;

    if (debtor.amount < 0.01) i++;
    if (creditor.amount < 0.01) j++;
  }

  return settlements;
}

module.exports = { calculateSettlements };
