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
    label: "MENUITEMS.CUSTOMER.TEXT",
    icon: "bx-file",
    subItems: [
      {
        id: 5,
        label: "MENUITEMS.CUSTOMER.REGISTER",
        link: "/khach-hang/duyet-ho-so",
        parentId: 4,
      },
      {
        id: 6,
        label: "MENUITEMS.CUSTOMER.PROFILE.TEXT",
        parentId: 4,
        subItems: [
          {
            id: 7,
            label: "MENUITEMS.CUSTOMER.PROFILE.ENTERPRISE",
            link: "/khach-hang/doanh-nghiep",
            parentId: 6,
          },
          {
            id: 8,
            label: "MENUITEMS.CUSTOMER.PROFILE.INDIVIDUAL",
            link: "/khach-hang/ca-nhan",
            parentId: 6,
          },
        ],
      },
    ],
  },
  {
    id: 12,
    label: "MENUITEMS.ORDERS.MANAGER.TEXT",
    link: "/quan-ly-don-hang",
    icon: "bx-box",
  },
  {
    id: 10,
    isLayout: true,
    permissionKey: CommonPermissionKey.InternalAdmin(),
  },
  {
    id: 11,
    label: "MENUITEMS.APPS.TEXT",
    isTitle: true,
    permissionKey: CommonPermissionKey.InternalAdmin(),
  },
  {
    id: 13,
    label: "Đăng xuất",
    icon: "bx-log-out",
    link: "/account/login",
  },
  {
    id: 15,
    label: "MENUITEMS.KEYWORD.MANAGER.TEXT",
    icon: "bx-font",
    subItems: [
      {
        id: 16,
        label: "MENUITEMS.KEYWORD.MANAGER.WARNING",
        link: "/quan-ly-keyword",
        parentId: 15,
        permissionKey: "JvlPortal.KeyWords.ViewKeyWords",
      },
      {
        id: 17,
        label: "MENUITEMS.KEYWORD.PINMANAGER.WARNING",
        link: "/quan-ly-pin-keyword",
        parentId: 15,
        permissionKey: "JvlPortal.KeyWords.ViewKeyWordsPin",
      },
    ],
  },
  // {
  //   id: 10,
  //   label: "Khách hàng",
  //   icon: "bx bxs-user-pin",
  //   link: "customer/list",
  //   permissionKey: CommonPermissionKey.InternalAdmin(),
  // }
];
