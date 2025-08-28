export interface OrderCustomDto {
  id: number;
  batchNo: string;
  refCode: string;
  customName: string;
  customCode: string;
  customRefCode: string;
  description: string;
  createdAt: string;
  statusId: number;
  statusName: string;
  actionTime: string;
  customerCode: string;
  customerName: string;
  customerRefCode: string;
  phoneNumber: string;
  domTrackingId: string;
  deliveryAddress: string;
  paymentStatusId: string;
  paymentStatusName: string;
  paymentTime: string;
}

export interface OrderListDto {
  refCode: string;
  lastModificationTime: string;
  lastStatusName: string;
}

export interface OrderTrackingResult {}
