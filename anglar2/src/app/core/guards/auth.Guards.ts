import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { storageGet } from "../service/browser-storage";

// Auth Guard to protect routes from unauthorized access.
// On the server there is no localStorage, so rendering is allowed and the
// client-side guard decides after hydration.
export const authGuard: CanActivateFn = () => {
  const router = inject(Router);

  if (typeof window === 'undefined' || storageGet('token') != null) {
    return true;
  }
  router.navigate(['/auth/login']);
  return false;
};
