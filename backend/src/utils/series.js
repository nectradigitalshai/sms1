'use strict';

/**
 * Transactional ID / voucher / receipt generators replicating exact ASP.NET
 * ConnectionClass & page helper sequences with row-level locks (`FOR UPDATE`).
 */

async function nextVoucherNo(conn, { companyId = '1', partyCode = 0, partyName = '', findIn = '', grandTotal = 0, remark = '', branchId = '' } = {}) {
  const [rows] = await conn.query(
    'SELECT IFNULL(MAX(VoucherNo), 0) + 1 AS nextNo FROM vouchernos WHERE comapanyid = ? FOR UPDATE',
    [String(companyId)]
  );
  const voucherNo = Number(rows[0].nextNo);
  await conn.query(
    `INSERT INTO vouchernos (VoucherNo, comapanyid, GenerateDate, PartyCode, PartyName, Remark, FindIn, GrandTotal, BranchID)
     VALUES (?, ?, CURDATE(), ?, ?, ?, ?, ?, ?)`,
    [voucherNo, String(companyId), Number(partyCode || 0), String(partyName || ''), String(remark || ''), String(findIn || ''), String(grandTotal || 0), String(branchId || '')]
  );
  return voucherNo;
}

async function nextReceiptNo(conn) {
  const [rows] = await conn.query(
    'SELECT IFNULL(MAX(EntryNo), 0) + 1 AS nextNo FROM recieptno_pool FOR UPDATE'
  );
  const receiptNo = Number(rows[0].nextNo);
  await conn.query('INSERT INTO recieptno_pool (EntryNo) VALUES (?)', [receiptNo]);
  return receiptNo;
}

async function nextAccountCode(conn, companyId = '1') {
  const [rows] = await conn.query(
    'SELECT IFNULL(MAX(account_code), 0) + 1 AS nextCode FROM accounts_head WHERE comapanyid = ? FOR UPDATE',
    [String(companyId)]
  );
  return Number(rows[0].nextCode);
}

async function getNextBranchCodeAndId(conn) {
  const [rows] = await conn.query(
    `SELECT IFNULL(MAX(CAST(Branch_code AS UNSIGNED)), 0) + 1 AS nextCode,
            IFNULL(MAX(CAST(Branch_ID AS UNSIGNED)), 0) + 1 AS nextIdNum
     FROM branch_master FOR UPDATE`
  );
  const branchCode = String(rows[0].nextCode);
  const branchId = `00${rows[0].nextIdNum}`;
  return { branchCode, branchId };
}

async function getNextCenterCode(conn, branchId) {
  const bId = String(branchId || '').trim();
  const [rows] = await conn.query(
    `SELECT IFNULL(MAX(CAST(SUBSTRING(Center_code, 4, 5) AS UNSIGNED)), 0) + 1 AS nextNum
     FROM center_master
     WHERE Branch_ID = ? FOR UPDATE`,
    [bId]
  );
  const numStr = String(rows[0].nextNum).padStart(3, '0');
  return `${bId}${numStr}`;
}

async function getNextAppAndFormNo(conn) {
  const [rows] = await conn.query(
    `SELECT IFNULL(MAX(CAST(appNo AS UNSIGNED)), 0) + 1 AS nextAppNo,
            IFNULL(MAX(CAST(FormNo AS UNSIGNED)), 0) + 1 AS nextFormNo
     FROM memberdetails FOR UPDATE`
  );
  return {
    appNo: String(rows[0].nextAppNo),
    formNo: String(rows[0].nextFormNo),
  };
}

/**
 * Reconstructs proc_getmemberandloanid '1' / '2' matching memseries_master / planseries_master
 * and existing ID formats (e.g. member and loan codes).
 */
async function nextMemberId(conn) {
  const [seriesRows] = await conn.query('SELECT MemSeries, BranchInclusive FROM memseries_master LIMIT 1');
  const [maxRows] = await conn.query(
    `SELECT IFNULL(MAX(CAST(SUBSTRING(Member_Id, 3) AS UNSIGNED)), 0) AS maxNum
     FROM memberdetails
     WHERE Member_Id REGEXP '^(SM|ND)[0-9]+$' FOR UPDATE`
  );
  const maxNum = Number(maxRows[0].maxNum || 0);
  if (maxNum > 0 || (seriesRows.length && String(seriesRows[0].MemSeries || '').length > 0)) {
    const nextNum = maxNum + 1;
    const width = Math.max(5, String(nextNum).length);
    return `SM${String(nextNum).padStart(width, '0')}`;
  }
  return `SM00001`;
}

function extractReservedLoanId(val) {
  const m = /^\[LOANID:((?:SMS|PRD)[0-9]+)\]/i.exec(String(val || '').trim());
  return m ? m[1].toUpperCase() : '';
}

function formatReservedLoanTag(loanId) {
  const clean = String(loanId || '').trim().toUpperCase();
  return clean ? `[LOANID:${clean}]` : '';
}

async function queryMaxLoanNumber(queryable, forUpdate = false) {
  const lockSql = forUpdate ? ' FOR UPDATE' : '';
  const [pdRows] = await queryable.query(
    `SELECT IFNULL(MAX(CAST(SUBSTRING(LoanId, 4) AS UNSIGNED)), 0) AS maxLoan
     FROM purchase_details
     WHERE LoanId REGEXP '^(SMS|PRD)[0-9]+$'${lockSql}`
  );
  const [subRows] = await queryable.query(
    `SELECT IFNULL(MAX(CAST(SUBSTRING(LoanId, 4) AS UNSIGNED)), 0) AS maxLoan
     FROM subcriptionreq
     WHERE LoanId REGEXP '^(SMS|PRD)[0-9]+$'${lockSql}`
  );
  const [memRows] = await queryable.query(
    `SELECT IFNULL(MAX(CAST(SUBSTRING_INDEX(SUBSTRING(RemarkNew, 12), ']', 1) AS UNSIGNED)), 0) AS maxLoan
     FROM memberdetails
     WHERE RemarkNew REGEXP '^\\\\[LOANID:(SMS|PRD)[0-9]+\\\\]'${lockSql}`
  );
  return Math.max(
    Number(pdRows[0]?.maxLoan || 0),
    Number(subRows[0]?.maxLoan || 0),
    Number(memRows[0]?.maxLoan || 0)
  );
}

async function previewNextLoanId(queryable) {
  const nextNum = (await queryMaxLoanNumber(queryable, false)) + 1;
  const width = Math.max(6, String(nextNum).length);
  return `SMS${String(nextNum).padStart(width, '0')}`;
}

async function nextLoanId(conn) {
  const nextNum = (await queryMaxLoanNumber(conn, true)) + 1;
  const width = Math.max(6, String(nextNum).length);
  return `SMS${String(nextNum).padStart(width, '0')}`;
}

module.exports = {
  nextVoucherNo,
  nextReceiptNo,
  nextAccountCode,
  getNextBranchCodeAndId,
  getNextCenterCode,
  getNextAppAndFormNo,
  nextMemberId,
  nextLoanId,
  previewNextLoanId,
  extractReservedLoanId,
  formatReservedLoanTag,
};
