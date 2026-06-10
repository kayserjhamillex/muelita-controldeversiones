import { ToastrService } from 'ngx-toastr';
import { Usuario } from '../model/usuario';
import { UsuarioService } from '../services/usuario.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ConfigComponent } from './shared/config/config.component';
import { FooterComponent } from './shared/footer/footer.component';
import { SidebarComponent } from './shared/sidebar/sidebar.component';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AuthenticationService } from './../services/authentication.service';
import { Component, ElementRef, HostListener, OnInit, Renderer2, ViewChild } from '@angular/core';

@Component({
    selector: 'app-core',
    imports: [
        RouterModule,
        ConfigComponent,
        FooterComponent,
        SidebarComponent,
        FormsModule,
        ReactiveFormsModule
    ],
    templateUrl: './core.component.html',
    styleUrls: ['./core.component.css']
})
export default class CoreComponent implements OnInit {
  theuser: Usuario = {
    id: 0,
    Nombre: '',
    Apellido: '',
    Correo: '',
    Celular: '',
    Documento: '',
    Colegiatura: '',
    FechaNacimiento: new Date(),
    Contrasenia: '',
    Codigo: '',
    Foto: '',
    GeneroId: 0,
    SedeId: 0,
    TipoDocumentoId: 0,
    TipoUsuarioId: 0,
    EstadoId: 0,
    VinculacionId: 0
  };
  private classAdded = false;
  pluginVisible = false;
  @ViewChild('pluginContainer') pluginContainer!: ElementRef;
  @ViewChild('toggleButton') toggleButton!: ElementRef;
  nombrecompleto: any = '';
  data = '';
  constructor(
    private router: Router,
    private renderer: Renderer2,
    private toastr: ToastrService,
    private activatedRoute: ActivatedRoute,
    private usuarioService: UsuarioService,
    private almacenamientoService: AuthenticationService
  ) {}
  toggleBodyClass(): void {
    const body = document.body;
    if (body.classList.contains('g-sidenav-pinned')) {
      this.renderer.removeClass(body, 'g-sidenav-pinned');
    } else {
      this.renderer.addClass(body, 'g-sidenav-pinned');
    }
  }
  togglePlugin(event: Event): void {
    // Evitar la propagación para que el click no sea detectado en el documento
    event.stopPropagation();
    this.pluginVisible = !this.pluginVisible;
  }
  ngOnInit() {
    const token: any = localStorage.getItem('Muelita 🦷');
    if (token !== null) {
      const client: any = JSON.parse(token.toString());
      this.theuser = client;
      this.nombrecompleto = this.theuser.Nombre + ' ' + this.theuser.Apellido;
      this.toastr.success('Bienvenido ' + this.nombrecompleto.toString());
    } else {
      this.toastr.error('Redireccionando a login', 'Warning');
      this.sacarlo();
    }
  }
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event): void {
    const clickTarget = event.target as HTMLElement;
    const clickedInsidePlugin = this.pluginContainer.nativeElement.contains(clickTarget);
    const clickedToggleButton = this.toggleButton.nativeElement.contains(clickTarget);
    // Si el clic ocurrió fuera del contenedor y del botón, se oculta el plugin
    if (!clickedInsidePlugin && !clickedToggleButton) {
      this.pluginVisible = false;
    }
  }
  sacarlo() {
    this.toastr.warning('Usted no Inicio Sesión', 'Warning');
    // this.toastr.info('Usted debe ser administrador para poder acceder');
    this.goAuth();
  }
  goAuth() {
    this.toastr.info('Redireccionandolo al Login');
    this.router.navigate(
      [
        'auth'
      ]
    );
  }
  loggout() {
    this.almacenamientoService.loggout();
    this.goAuth();
  }
}
