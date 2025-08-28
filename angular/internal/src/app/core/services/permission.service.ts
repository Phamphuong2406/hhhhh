import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { PagingResult } from "../models/pagingResult.models";
import { OrderCustomDto } from "../models/checkpoint.models";
import { environment } from "src/environments/environment";
import { ApplicationConfigService } from "./application-config.service";
import { map } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class PermissionService {
  constructor(private config: ApplicationConfigService) {}

  getGrantedPolicy$(key: string) {
    return this.getStream().pipe(
      map((grantedPolicies: any) => this.isPolicyGranted(key, grantedPolicies))
    );
  }

  getGrantedPolicy(key: string | undefined) {
    const policies = this.getSnapshot();
    return this.isPolicyGranted(key, policies);
  }

  filterItemsByPolicy<T>(items: Array<any>) {
    const policies = this.getSnapshot();
    return items.filter(
      (item) =>
        !item.requiredPolicy ||
        this.isPolicyGranted(item.requiredPolicy, policies)
    );
  }

  filterItemsByPolicy$<T>(items: Array<any>) {
    return this.getStream().pipe(
      map((policies: any) =>
        items.filter(
          (item) =>
            !item.requiredPolicy ||
            this.isPolicyGranted(item.requiredPolicy, policies)
        )
      )
    );
  }

  protected isPolicyGranted(
    key: string | undefined,
    grantedPolicies: Record<string, boolean>
  ) {
    if (!key) return true;

    const orRegexp = /\|\|/g;
    const andRegexp = /&&/g;

    // TODO: Allow combination of ANDs & ORs
    if (orRegexp.test(key)) {
      const keys = key.split("||").filter(Boolean);

      if (keys.length < 2) return false;

      return keys.some((k) => this.getPolicy(k.trim(), grantedPolicies));
    } else if (andRegexp.test(key)) {
      const keys = key.split("&&").filter(Boolean);

      if (keys.length < 2) return false;

      return keys.every((k) => this.getPolicy(k.trim(), grantedPolicies));
    }

    return this.getPolicy(key, grantedPolicies);
  }

  protected getStream() {
    return this.config.getAll$().pipe(map(this.mapToPolicies));
  }

  protected getSnapshot() {
    return this.mapToPolicies(this.config.getAll());
  }

  protected mapToPolicies(applicationConfiguration: any) {
    return applicationConfiguration?.auth?.grantedPolicies || {};
  }

  protected getPolicy(key: string, grantedPolicies: Record<string, boolean>) {
    return grantedPolicies[key] || false;
  }
}
