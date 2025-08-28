import { MenuItem } from "./menu.model";
import * as CommonPermissionKey from "src/app/shared/permission/common.permission-key";

export const MENU: MenuItem[] = [
  {
    id: 1,
    label: "MENUITEMS.MENU.TEXT",
    isTitle: true,
  },
  {
    id: 2,
    label: "MENUITEMS.DASHBOARDS.TEXT",
    icon: "bx-home-circle",
    subItems: [
      {
        id: 3,
        label: "MENUITEMS.DASHBOARDS.LIST.DEFAULT",
        link: "/",
        parentId: 2,
      },
    ],
  },
  {
    id: 4,
    label: "MENUITEMS.CUSTOMER.PROFILE.TEXT",
    icon: "bx-id-card",
    link: "ho-so-ca-nhan",
  },
  {
    id: 5,
    label: "MENUITEMS.ORDER.LIST",
    icon: "bx-box",
    link: "quan-ly-don-hang",
  },

  {
    id: 6,
    label: "Đăng xuất",
    icon: "bx-log-out",
    link: "account/login",
  },

  // {
  //   id: 10,
  //   label: "Khách hàng",
  //   icon: "bx bxs-user-pin",
  //   link: "customer/list",
  //   permissionKey: CommonPermissionKey.InternalAdmin(),
  // }
];
