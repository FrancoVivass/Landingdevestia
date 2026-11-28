import { CommonModule } from '@angular/common';
import { Component, OnInit, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Release {
  version: string;
  label: string;
  size: string;
  download: string;
  latest?: boolean;
  notes: string;
}

interface ProductType {
  id: string;
  name: string;
  description: string;
  available: boolean;
  releases: Release[];
}

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  readonly productTypes = signal<ProductType[]>([]);
  readonly selectedType = signal('');
  readonly selectedVersion = signal('');
  readonly loadingReleases = signal(true);
  readonly selectedProduct = computed(() =>
    this.productTypes().find((type) => type.id === this.selectedType()),
  );
  readonly releases = computed(() => this.selectedProduct()?.releases ?? []);
  readonly selectedRelease = computed(() =>
    this.releases().find((release) => release.version === this.selectedVersion()),
  );

  ngOnInit(): void {
    fetch('product-types.json')
      .then((response) => {
        if (!response.ok) throw new Error('No se pudo cargar el catálogo');
        return response.json() as Promise<ProductType[]>;
      })
      .then((types) => {
        this.productTypes.set(types);
        const firstAvailable = types.find((type) => type.available) ?? types[0];
        this.selectedType.set(firstAvailable?.id ?? '');
        this.selectDefaultVersion(firstAvailable);
      })
      .catch(() => this.productTypes.set([]))
      .finally(() => this.loadingReleases.set(false));
  }

  onTypeChange(typeId: string): void {
    this.selectedType.set(typeId);
    this.selectDefaultVersion(this.productTypes().find((type) => type.id === typeId));
  }

  private selectDefaultVersion(type?: ProductType): void {
    this.selectedVersion.set(
      type?.releases.find((release) => release.latest)?.version ?? type?.releases[0]?.version ?? '',
    );
  }
}
