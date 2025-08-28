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
        { code: this.ENTERPRISE_CODE_CONST , name: "Doanh nghiệp" },
        { code: this.INDIVIDUAL_CODE_CONST, name: "Cá nhân" }
    ]
}