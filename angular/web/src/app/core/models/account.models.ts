export class TicketRegisterRequestModel {
    CustomerType: string
    CompanyName?: string
    CompanyAddress?: string

    //Người đại diện
    CompanyRepresentative: string
    //Mã số thuế
    TaxCode?: string
    PhoneNumber: string
    Email: string

    ServiceCode: string
    // Địa chỉ nhận hàng
    ShippingAddress: string

    //SĐT người nhận hàng
    RecipientPhoneNumber: string

}

export class CreateUpdateTicketsRequestModel {
    companyName: string
    companyAddress: string

    //Người đại diện
    companyRepresentative: string
    //Mã số thuế
    taxCode: string
    phoneNumber: string
    email: string

    // Địa chỉ nhận hàng
    shippingAddress: string

    //SĐT người nhận hàng
    recipientPhoneNumber: string

}

export class ServiceType {
    serviceCode: string
    name: string
}

export class CustomerType {
    code: string
    name: string
}

export class TicketModel {
    actionTime: string;
    companyAddress: string;
    companyName: string;
    companyRepresentative: string;
    createdAt: string;
    customerType: string;
    customerTypeName: string;
    email: string;
    note: string;
    phoneNumber: string;
    recipientPhoneNumber: string;
    serviceCode: string;
    serviceName: string;
    shippingAddress: string;
    stateCode: string;
    stateId: string;
    taxCode: string;
    ticketId: string;
    ticketType: string;
    isWaitingProcess: boolean
}

export class ApproveTicketRegisterRequestModel {
    CustomerCode: string;
    StateId: string;
    Note: string;
}

export class RejectTicketRegisterRequestModel {
    StateId: string;
    Note: string;
}

export class AccountModel {
    code: string;
    customerType: string;
    companyName: string;
    companyAddress: string;
    companyRepresentative: string;
    taxCode: string;
    phoneNumber: string;
    email: string;
    serviceCode: string;
    serviceName: string;
    shippingAddress: string;
    recipientPhoneNumber: string;
    createdAt: Date;
    isActive: boolean;
    isMain: boolean;
    isCreatedAccount: boolean;
}

export class SubAccountModel {
    displayName: string;
    email: string;
    isMain: boolean;
}

export class CreateUpdateSubAccountRequestModel{
    displayName : string;
    email: string;
}

export class TicketUpdateModel {
    newValue: string;
    oldValue: string;
    stateId: string;
    ticketType: string;
  }