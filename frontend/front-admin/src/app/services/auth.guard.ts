// auth.guard.ts
import {
  Injectable
} from '@angular/core';
import {
  CanActivate,
  Router,
  ActivatedRouteSnapshot
} from '@angular/router';
import {
  AuthService
} from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const allowedRoles = route.data['roles'] as Array < number > ;
    // Si es el dueño, acceso total
    if (this.authService.isOwner()) {
      return true;
    } else {
      if (this.authService.hasAnyRole(allowedRoles)) {
        // Si el usuario tiene alguno de los roles permitidos, acceso permitido
        return true;
      } else {
        // Si el usuario no tiene los roles permitidos, redirigir a la página de no autorizado
        this.router.navigate(
          [
            'dashboard',
            'no-autorizado'
          ]
        );
        return false;
      }
    }
  }
}
