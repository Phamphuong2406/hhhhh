import { MenuItem } from "./menu.model";
import * as CommonPermissionKey from "src/app/shared/permission/common.permission-key";

export const MENU: MenuItem[] = [
  {
    id: 1,
    label: "MENUITEMS.DASHBOARDS.TEXT",
    icon: "bx-home-circle",
    link: "/",
  },
  // {
  //   id: 2,
  //   label: "Apps",
  //   icon: "bx-tone",
  //   isUiElement: true,
  //   permissionKey: CommonPermissionKey.InternalAdmin(),
  //   subItems: [
  //     {
  //       id: 201,
  //       label: "Khách hàng",
  //       link: "/customer/list",
  //       parentId: 2,
  //     },
  //     {
  //       id: 202,
  //       label: "Trạng thái ĐH",
  //       icon: "bx bxs-factory",
  //       link: "/operation/update-status",
  //       permissionKey: CommonPermissionKey.InternalAdmin(),
  //     },
  //     {
  //       id: 203,
  //       label: "Quản lý Mã tracking",
  //       icon: "bx bx-food-menu",
  //       link: "/operation/order",
  //       permissionKey: CommonPermissionKey.InternalAdmin(),
  //     },
  //   ],
  // }
];
