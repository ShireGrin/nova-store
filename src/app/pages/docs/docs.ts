import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PageHeaderComponent } from '../../components/page-header/page-header';
import {
  PROJECT_ACCESSIBILITY,
  PROJECT_COMMANDS,
  PROJECT_DECISIONS,
  PROJECT_DEPLOYMENT,
  PROJECT_DOCS_SECTIONS,
  PROJECT_LINKS,
  PROJECT_PALETTE,
  PROJECT_STRUCTURE,
  PROJECT_SUMMARY
} from '../../core/project-docs';

@Component({
  selector: 'app-docs',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeaderComponent, RouterLink],
  templateUrl: './docs.html',
  styleUrl: './docs.scss'
})
export class DocsPage {
  readonly sections = PROJECT_DOCS_SECTIONS;
  readonly summary = PROJECT_SUMMARY;
  readonly links = PROJECT_LINKS;
  readonly commands = PROJECT_COMMANDS;
  readonly structure = PROJECT_STRUCTURE;
  readonly palette = PROJECT_PALETTE;
  readonly decisions = PROJECT_DECISIONS;
  readonly accessibility = PROJECT_ACCESSIBILITY;
  readonly deployment = PROJECT_DEPLOYMENT;
}
