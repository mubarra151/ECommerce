import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-spinner',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="d-flex justify-content-center align-items-center py-5">
      <div class="spinner-border" style="color:#667eea;width:3rem;height:3rem" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>
  `
})
export class SpinnerComponent {}