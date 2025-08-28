export class NgSelectItemModel {
    text: string;
    value: any;
    selected?: boolean
}

export enum InvoiceStatusTypes {
    cancel = -99,

    new= 0,
    
    // Đã phản hồi, chờ xử lý
    waitingForCustomerCorrection = 5,

    // Chờ xác nhận
    pendingConfirmation = 10,


    // Đã tiếp nhận
    confirmed = 60,

    // Đã xong
    complated = 99
}

export class InvoiceStatusService {
    constructor() { }

    public invoiceStatusSelectItems: NgSelectItemModel[] = [
        { value: InvoiceStatusTypes.new, text: "Mơi tạo" },
        { value: InvoiceStatusTypes.pendingConfirmation, text: "Chờ xác nhận" },
        { value: InvoiceStatusTypes.waitingForCustomerCorrection, text: "Đã phản hồi, chờ xử lý" },
        { value: InvoiceStatusTypes.confirmed, text: "Đã tiếp nhận" },
        { value: InvoiceStatusTypes.complated, text: "Đã xong" },
    ]

    public invoiceStatusSeleectItemsWithAllOption(): NgSelectItemModel[]  {
        var newArr = [...this.invoiceStatusSelectItems]
        newArr.unshift({ value: "", text: "Tất cả", selected: true })
        return newArr;
    }
}


export enum ShippingStatusTypes {
    cancel = -99,
    
    // Đã đến kho nước ngoài
    arrivedAtOverseasWarehouse = 10,
    
    // Đã mang ra Hub
    takenToHub = 20,
    
    // Đang vận chuyển về VN
    inTransitToVietnam = 30,
    
    // Đã đến cảng VN
    arrivedAtVNPort = 40,
    
    // Đang giao
    inDelivery = 50,
    
    // Đã giao
    delivered = 60,
    
    // Đang xử lý thủ tục
    processingCustomsProcedures = 70,

    //Chưa giao thành công
    deliveryUnsuccessful = 80,
}


export class NgSelectCustomItems {
    constructor() { }

    public shippingStatusSelectItems: NgSelectItemModel[] = [
        { value: "", text: "Tất cả", selected: true },
        { value: ShippingStatusTypes.arrivedAtOverseasWarehouse, text: "Đã đến kho nước ngoài" },
        { value: ShippingStatusTypes.takenToHub, text: "Đã mang ra Hub" },
        { value: ShippingStatusTypes.inTransitToVietnam, text: "Đang chuyển về VN" },
        { value: ShippingStatusTypes.arrivedAtVNPort, text: "Đã đến cảng VN" },
        { value: ShippingStatusTypes.inDelivery, text: "Đang giao" },
        { value: ShippingStatusTypes.deliveryUnsuccessful, text: "Chưa giao thành công" },
        { value: ShippingStatusTypes.delivered, text: "Đã xong" },
        { value: ShippingStatusTypes.processingCustomsProcedures, text: "Đang xử lý thủ tục" },
    ]

    public shippingTermsSelectItems: NgSelectItemModel[] = [
        { value: ShippingTermTypes.exw, text: ShippingTermTypes.exw, selected : true },
        { value: ShippingTermTypes.fca, text: ShippingTermTypes.fca },
        { value: ShippingTermTypes.fob, text: ShippingTermTypes.fob },
        { value: ShippingTermTypes.cfr, text: ShippingTermTypes.cfr },
        { value: ShippingTermTypes.cif, text: ShippingTermTypes.cif },
        { value: ShippingTermTypes.cip, text: ShippingTermTypes.cip },
        { value: ShippingTermTypes.cpt, text: ShippingTermTypes.cpt },
        { value: ShippingTermTypes.dpu, text: ShippingTermTypes.dpu },
        { value: ShippingTermTypes.ddp, text: ShippingTermTypes.ddp },
        { value: ShippingTermTypes.dap, text: ShippingTermTypes.dap },
    ]

    public termOfPaymentSelectItems: NgSelectItemModel[] = [
        { value: TermOfPayment.cod, text: TermOfPayment.cod},
        { value: TermOfPayment.ttr, text: TermOfPayment.ttr },
        { value: TermOfPayment.lc, text: TermOfPayment.lc },
    ]
}

export enum ShippingTermTypes {
    exw = "EXW",
    fca = "FCA",
    fob = "FOB",
    cfr = "CFR",
    cif = "CIF",
    cip = "CIP",
    cpt = "CPT",
    dpu = "DPU",
    ddp = "DDP",
    dap = "DAP",
}


export enum TermOfPayment {
    cod = "COD",
    ttr = "TTR",
    lc = "L/C"
}



