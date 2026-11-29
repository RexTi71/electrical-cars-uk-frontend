import {Service, signal} from '@angular/core';

export interface ToastState {
  visible: boolean;
  message: string;
  isError: boolean;
}

@Service()
export class ToastService {
  private timerId: ReturnType<typeof setTimeout> | null = null;

  readonly toast = signal<ToastState>({
    visible: false,
    message: '',
    isError: false,
  });

  success(message: string, durationMs = 5000) {
    this.show(message, false, durationMs);
  }

  error(message: string, durationMs = 5000) {
    this.show(message, true, durationMs);
  }

  hide() {
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }

    this.toast.update((current) => ({
      ...current,
      visible: false,
    }));
  }

  private show(message: string, isError: boolean, durationMs: number) {
    if (this.timerId) {
      clearTimeout(this.timerId);
    }

    this.toast.set({
      visible: true,
      message,
      isError,
    });

    if (durationMs > 0) {
      this.timerId = setTimeout(() => {
        this.hide();
      }, durationMs);
    }
  }
}
