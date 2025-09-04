// import { environment } from "environments/environment";

// const prefix = ".."
// const prefix = environment.production

// const prefix = ".."
//   const prefix = ""  // for deply in spring boot
const prefix = "api"  // for deploy on tomcat


//report
export const API_REPORT: string = `${prefix}/api`;
export const API_BACKPAGE: string = `${prefix}/api/bakePage`;

// Login
export const API_LOGIN: string = `${prefix}/api/authenticate`;
export const API_AUTH: string = `${prefix}/api/token/generate-token`;
export const API_AUTH_VALIDATE_TOKEN: string = `${prefix}/api/menu/validate-token`;
export const API_AUTH_REFRESH_TOKEN: string = `${prefix}/api/menu/refresh-token`;
export const API_USER_LOGOUT: string = `${prefix}/api/user/logout/`;
export const API_CLOSE_SERVER: string = `${prefix}/api/user/close-connection`;
// Add USer
export const API_SINGUP: string = `${prefix}/api/register`;


// // Dashboard
export const API_DATE_TO_DATE_TOTAL: string = `${prefix}/api/dateTodateTotal`;
export const API_DAILY_TOTAL: string = `${prefix}/api/dailytotal`;
export const API_CURRENTMOUNTH_TOTAL: string = `${prefix}/api/totalsum/currentmonth`;
export const API_CURRENTYEAR_TOTAL: string = `${prefix}/api/totalsum/currentyear`;
export const API_DAILY_CHART: string = `${prefix}/api/dailyChart`;
export const API_PETROL_CURRENTYEAR_DATE: string = `${prefix}/api/petrol-year-total`;
export const API_DIESEL_CURRENTYEAR_DATE: string = `${prefix}/api/diesel-year-total`;
export const API_XP_PETROL_CURRENTYEAR_DATE: string = `${prefix}/api/XPpetrol-year-total`;
export const API_JAMABAKI_CURRENTYEAR_DATE: string = `${prefix}/api/jamabaki-year-total`;

// Purchase Sell
export const API_PURCHASE_LIST: string = `${prefix}/api/purchasesList`;
export const API_PURCHASE_ADD: string = `${prefix}/api/addPurchase`;
export const API_PURCHASE_EDIT: string = `${prefix}/api/updatePurchase`;
export const API_PURCHASE_DELETE: string = `${prefix}/api/deletePurchase`;

// Extra Purchase Sell
export const API_EXTRA_PURCHASE_LIST: string = `${prefix}/api/extraPurchasesList`;
export const API_EXTRA_PURCHASE_ADD: string = `${prefix}/api/extraAddPurchase`;
export const API_EXTRA_PURCHASE_EDIT: string = `${prefix}/api/extraUpdatePurchase`;
export const API_EXTRA_PURCHASE_DELETE: string = `${prefix}/api/extraDeletePurchase`;

// Petrol Sell
export const API_PETROL_LIST: string = `${prefix}/api/petrolSellList`;
export const API_PETROL_ADD: string = `${prefix}/api/addPetrolsell`;
export const API_PETROL_EDIT: string = `${prefix}/api/updatePetrolsell`;
export const API_PETROL_DELETE: string = `${prefix}/api/deletePetrol`;

// XP_Petrol 
export const API_XP_PETROL_LIST: string = `${prefix}/api/XPPetrolsellList`;
export const API_XP_PETROL_ADD: string = `${prefix}/api/addXPPetrolsell`;
export const API_XP_PETROL_EDIT: string = `${prefix}/api/updateXpPetrolsell`;
export const API_XP_PETROL_DELETE: string = `${prefix}/api/deletexpPetrol`;

// Diesel Sell
export const API_DIESEL_LIST: string = `${prefix}/api/dieselSellList`;
export const API_DIESEL_ADD: string = `${prefix}/api/addDieselSell`;
export const API_DIESEL_EDIT: string = `${prefix}/api/updateDieselsell`;
export const API_DIESEL_DELETE: string = `${prefix}/api/deleteDiesel`;


// Power Diesel 
export const API_POWER_DIESEL_LIST: string = `${prefix}/api/powerDieselList`;
export const API_POWER_DIESEL_ADD: string = `${prefix}/api/addpowerDiesel`;
export const API_POWER_DIESEL_EDIT: string = `${prefix}/api/updatepowerDiesel`;
export const API_POWER_DIESEL_DELETE: string = `${prefix}/api/deletepowerDiesel`;

// Oil Sell
export const API_OILSELL_LIST: string = `${prefix}/api/oilSellList`;
export const API_OILSELL_ADD: string = `${prefix}/api/addOilsell`;
export const API_OILSELL_DELETE: string = `${prefix}/api/deleteOilSell`;
export const API_OILSELL_LIST_REPORT: string = `${prefix}/api/oillist`;
export const API_OILTYPE_ADD: string = `${prefix}/api/addoilType`;

// Petrol/Diesel Dip 
export const API_PD_DIP_LIST: string = `${prefix}/api/dipPDStockList`;
export const API_PD_DIP_MAIN_TABLE_LIST: string = `${prefix}/api/dipvalueMainTable`;
export const API_PD_DIP_ADD: string = `${prefix}/api/addPDDipsell`;
export const API_PD_DIP_EDIT: string = `${prefix}/api/editPDDipsell`;
export const API_PD_DIP_DELETE: string = `${prefix}/api/deleteDip`;
export const API_PD_DIP_LIST_POINT: string = `${prefix}/api/practicedip`;

// Extra Petrol/Diesel Dip 
export const API_EXTRA_PD_DIP_LIST: string = `${prefix}/api/extradipPDStockList`;
export const API_EXTRA_PD_DIP_MAIN_TABLE_LIST: string = `${prefix}/api/extradipvalueMainTable`;
export const API_EXTRA_PD_DIP_ADD: string = `${prefix}/api/addextraPDDipsell`;
export const API_EXTRA_PD_DIP_EDIT: string = `${prefix}/api/editExtraPDDipsell`;
export const API_EXTRA_PD_DIP_DELETE: string = `${prefix}/api/deleteExtraDip`;
export const API_EXTRA_PD_DIP_LIST_POINT: string = `${prefix}/api/extradip`;

// Kharch Sell
export const API_KHARCH_LIST: string = `${prefix}/api/kharchSellList`;
export const API_KHARCH_ADD: string = `${prefix}/api/addkharch`;
export const API_KHARCH_DELETE: string = `${prefix}/api/deleteKharch`;
export const API_EXPENSES_LIST: string = `${prefix}/api/expenseslist`;
export const API_EXPENSES_ADD: string = `${prefix}/api/addexpenses`;

//Atm Sell
export const API_ATMSELL_LIST: string = `${prefix}/api/atmSellList`;
export const API_ATMSELL_ADD: string = `${prefix}/api/addAtmSell`;
export const API_ATMSELL_DELETE: string = `${prefix}/api/deleteAtm`;


//Jama&Baki Sell
export const API_JAMABAKI_LIST: string = `${prefix}/api/jamaBakiList`;
export const API_JAMABAKI_ADD: string = `${prefix}/api/addJamabakiSell`;
export const API_JAMABAKI_EDIT: string = `${prefix}/api/updateJamaBakiSell`;
export const API_JAMABAKI_DELETE: string = `${prefix}/api/deleteJamaBaki`;



// Daily Report 
export const API_REPORT_BACK_PAGE: string = `${prefix}/api/`;
export const API_PDFDATA_SHOW: string = `${prefix}/api/pdfDataReport`;
export const API_EMPLOYEE_DETAILS_ADD: string = `${prefix}/api/addEmployees`;
export const API_EMPLOYEE_DETAILS_LIST: string = `${prefix}/api/employeesDataList`;
export const API_EMPLOYEE_IMAGES_ADD: string = `${prefix}/api/addImages`;
export const API_UPLOAD: string = `${prefix}/api/upload`;
export const API_EMPLOYEE_DATA: string = `${prefix}/api/employeExpenses-And-Notes`;
export const API_CUSTOMER_NAME: string = `${prefix}/api/customerName`;
// export const API_FIND_SENDER_RECEVIER: string = `${prefix}/api/findersenderrecevier`;
export const API_JAMA_BAKI_BY_NAME: string = `${prefix}/api/JamaBakiShow`;
export const API_AGGREGATED_DATA: string = `${prefix}/api/aggregated-data-alldata`;

// feedBack
export const API_FEEDBACK_ADD: string = `${prefix}/api/addFeedback`;

//Customer
export const API_CUSTOMER_UPDATE: string = `${prefix}/api/updateCustomer`;
export const API_CUSTOMER_ADD: string = `${prefix}/api/addCustomer`;

//User
export const API_USER_LIST: string = `${prefix}/api/userList`;
//UserMaster Sell
export const API_USERMASTER_ADD: string = `${prefix}/api/addUserMaster`;
export const API_USERMASTER_UPDATE: string = `${prefix}/api/updateUserMaster`;
export const API_USER_DELETE: string = `${prefix}/api/deleteUser`;


//Main
export const API_UGADTO_STOCK: string = `${prefix}/api/oneDayAgoUgadtoStock`;
export const API_PETROL_STOCK: string = `${prefix}/api/petrolStock`;
export const API_DIESEL_STOCK: string = `${prefix}/api/dieselStock`;

export const API_XP_PETROL_STOCK: string = `${prefix}/api/XppetrolStock`;
export const API_POWER_DIESEL_STOCK: string = `${prefix}/api/PowerdieselStock`;

export const API_OIL: string = `${prefix}/api/OilList`;
export const API_TRANSACTION: string = `${prefix}/api/transaction`;
export const API_KHARCH: string = `${prefix}/api/kharch`;
export const API_JAMA_BAKI: string = `${prefix}/api/jamabaki`;
export const API_PURCHASE: string = `${prefix}/api/purchase`;
export const API_EXTRA_PURCHASE: string = `${prefix}/api/extraPurchase`;
export const API_DIP: string = `${prefix}/api/dip`;
export const API_EXTRA_DIP: string = `${prefix}/api/extraDip`;
export const API_SAVE_FUEL_REPORT: string = `${prefix}/api/saveFuelReport`;
export const API_Petrol: string = `${prefix}/api/petrolList`;
export const API_DIESEL: string = `${prefix}/api/dieselList`;
export const API_USER_NAME_NOZZLE: string = `${prefix}/api/userNameAndNozzle`;
export const API_TOTAL_PERTOL_STOCK: string = `${prefix}/api/totalPetrolStock`;
export const API_TOTAL_DIESEL_STOCK: string = `${prefix}/api/totalDieselStock`;
export const API_TOTAL_XP_PERTOL_STOCK: string = `${prefix}/api/totalXPPetrolStock`;
export const API_TOTAL_POWER_DIESEL_STOCK: string = `${prefix}/api/totalPowerDieselStock`;
export const API_TOTAL_CASE: string = `${prefix}/api/totalCase`;
export const API_MONEY_DETAILS: string = `${prefix}/api/moneyDetails`;
export const API_MONEY_LIST: string = `${prefix}/api/moneyDetailsList`;
export const API_EXPENSE_EXCEL: string = `${prefix}/api/expensesExcel`;

export const API_XP_Petrol: string = `${prefix}/api/XPpetrolList`;
export const API_POWER_DIESEL: string = `${prefix}/api/powerDiesel`;

export const API_XP_POWER_SAVE: string = `${prefix}/api/saveXPPowerReport`;
export const API_USER_PUMP: string = `${prefix}/api/userPump`;
export const API_PETROL_STOCK_ADDEDIT = `${prefix}/api/petrolStockAddEdit`;
export const API_DIESEL_STOCK_ADDEDIT = `${prefix}/api/dieselStockAddEdit`;

export const API_XP_PETROL_STOCK_ADDEDIT = `${prefix}/api/XPpetrolStockAddEdit`;
export const API_POWER_DIESEL_STOCK_ADDEDIT = `${prefix}/api/PowerdieselStockAddEdit`;

export const API_GATT: string = `${prefix}/api/gattList`;
export const API_GATT_ADDEDIT = `${prefix}/api/gattAddEdit`;

export const API_DIESEL_GATT: string = `${prefix}/api/dieselgattList`;
export const API_DIESEL_GATT_ADDEDIT = `${prefix}/api/dieselgattAddEdit`;

export const API_XP_PETROL_GATT: string = `${prefix}/api/XpPetrolgattList`;
export const API_XP_PETROL_GATT_ADDEDIT = `${prefix}/api/XpPetrolgattAddEdit`;

export const API_POWER_DIESEL_GATT: string = `${prefix}/api/powerDieselgattList`;
export const API_POWER_DIESEL_GATT_ADDEDIT = `${prefix}/api/powerDieselgattAddEdit`;

export const API_PROFIT_LOSS_PDF = `${prefix}/api/generatePdf`;
export const API_EXTRA_PROFIT_LOSS_PDF = `${prefix}/api/extrageneratePdf`;

export const API_CHANGE_PASSWORD = `${prefix}/api`;


// // Report
// export const API_REPORT: string = `${prefix}/api/generate`;
// 

// // Purchase
// export const API_PURCAHSEDATA: string = `${prefix}/api/purchases`;
// export const API_PURCAHSEDATA_UPDATE: string = `${prefix}/api/updatePurchase`;
// export const API_PURCAHSEDATA_ADD: string = `${prefix}/api/purchases`;
// export const API_PURCHASEDATA_DELETE: string = `${prefix}/api/delete`;

// // Petrol
// export const API_PETROLSELL: string = `${prefix}/api/PetrolSell`;
// export const API_API_PETROLSELL_UPDATE: string = `${prefix}/api/Updatepetrolsell`;
// export const API_API_PETROLSELL_ADD: string = `${prefix}/api/petrolsell`;
// export const API_PETROLSELL_DELETE: string = `${prefix}/api/petrol`;


// // Diesel
// export const API_DIESELSELL: string = `${prefix}/api/DieselSell`;

// export const API_DIESELSELL_ADD: string = `${prefix}/api/dieselsell`;
// export const API_DIESELSELL_UPDATE: string = `${prefix}/api/Updatedieselsell`;
// export const API_API_DIESELSELL_ADD: string = `${prefix}/api/petrolsell`;
// export const API_DIESELSELL_DELETE: string = `${prefix}/api/diesel`;



// // Kharch
// export const API_KHARCHDATA_DELETE: string = `${prefix}/api/kharch`;

// // DipStock
// export const API_DIPSTOCK: string = `${prefix}/api/Dipstock`;
// export const API_DIPSTOCK_DELETE: string = `${prefix}/api/dip`;
// export const API_DIPSTOCK_UPDATE: string = `${prefix}/api/dipsell`;

// 
// export const API_DIP_VALUE: string = `${prefix}/api/dipvalue`;
// export const API_EMPLOYEES: string = `${prefix}/api/employees`;

// // OilSell
// export const API_OILSELL: string = `${prefix}/api/OilSell`;
// // export const API_OILSELL_DELETE: string = `${prefix}/api/oil`;
// export const API_OILSELL_UPDATE: string = `${prefix}/api/oilsell`;
// export const API_EXPENSES_NOTES: string = `${prefix}/api/expenses-and-notes`;

// // Images
//

// // Atm
// export const API_TRANSACTION: string = `${prefix}/api/transaction`;
// export const API_ATMDATA_DELETE: string = `${prefix}/api/transaction`;


// // feedback
// export const API_FEEDBACK: string = `${prefix}/api/feedback`;

// // Login
// export const API_LOGIN: string = `${prefix}/api/authenticate`;


// 

// // Customer
// export const API_CUSTOMER_UPDATE: string = `${prefix}/api/updateCustomer`;
export const API_CUSTOMER_DELETE: string = `${prefix}/api/customer`;
// export const API_CUSTOMER: string = `${prefix}/api/customer`;
// export const API_CUSTOMER_ALL: string = `${prefix}/api/customerall`;


// // findersenderrecevier
//

// // Employee
//
//

// // JAMABAKI
// export const API_JAMA_BAKI_DELETE: string = `${prefix}/api/jamaBaki`;
// export const API_JAMA_BAKI_UPDATE: string = `${prefix}/api/updateJamaBaki`;
//




// // export const API_KHARCH_LIST: string = `${prefix}/api/kharch`;
// export const API_JAMABAKI: string = `${prefix}/api/jamabaki`;
// export const API_UPLOAD: string = `${prefix}/api/upload`;
//
// export const API_TRANSATION_DATA: string = `${prefix}/api/transactiondata`;

