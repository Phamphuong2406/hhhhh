import { CustomerType, ServiceType } from "../models/account.models";

export class CustomerConst {
    constructor() { }
    public ENTERPRISE_CODE_CONST ="ENTERPRISE"
    public INDIVIDUAL_CODE_CONST ="INDIVIDUAL"
    public serviceTypes: ServiceType[] = [
        { serviceCode: "AIR", name: "Đường hàng không" },
        { serviceCode: "SEA", name: "Đường biển" }
    ]

    public customerTypes: CustomerType[] = [
        { code: "ENTERPRISE", name: "Doanh nghiệp" },
        { code: "INDIVIDUAL", name: "Cá nhân" }
    ]


    
}
export class UpdateInfoTicketTypes{
    public shippingAddress = "UPDATE_CUSTOMER_SHIPPING_ADDRESS";
    public email =  "UPDATE_CUSTOMER_EMAIL";
    public phoneNumber  = "UPDATE_CUSTOMER_PHONE_NUMBER";
    public recipientPhoneNumber  = "UPDATE_CUSTOMER_RECIPIENT_PHONE_NUMBER";
    public taxCode = "UPDATE_CUSTOMER_TAX_CODE";
    public companyRepresentative = "UPDATE_CUSTOMER_COMPANY_REPRESENTATIVE";
    public companyAddress ="UPDATE_CUSTOMER_COMPANY_ADDRESS";
    public companyName = "UPDATE_CUSTOMER_COMPANY_NAME";
  }