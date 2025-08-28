export class ShippingAddressModel {
  customerCode: string;
  addressId: string;
  recipientName: string;
  recipientPhoneNumber: string;
  recipientAddress: string;
}
export class ShippingAddressModelHaveCusParcelCode extends ShippingAddressModel {
  customerEnterParcelCode: string[];
}

export class ShippingAddressCreateModel {
  recipientName: string;
  recipientPhoneNumber: string;
  recipientAddress: string;
}

export class ShippingAddressUpdateModel extends ShippingAddressCreateModel {
  addressId: string;
}
