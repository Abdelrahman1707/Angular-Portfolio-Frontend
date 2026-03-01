import { Routes } from '@angular/router';
import { Home } from './layout/home/home';
import { Projects } from './layout/projects/projects';
import { Skills } from './layout/skills/skills';
import { About } from './layout/about/about';
import { Contact } from './layout/contact/contact';
import { Layout } from './layout/layout';
import { Dashboard } from './dashboard/dashboard';
import { Edithome } from './dashboard/edithome/edithome';
import { Editprojects } from './dashboard/editprojects/editprojects';
import { Editskills } from './dashboard/editskills/editskills';
import { Editabout } from './dashboard/editabout/editabout';
import { Editcontact } from './dashboard/editcontact/editcontact';
import { Summary } from './dashboard/summary/summary';
import { MessagesComponent } from './dashboard/messages/messages';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
  {
    path: '', component: Layout, children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: Home },
      { path: 'projects', component: Projects },
      { path: 'skills', component: Skills },
      { path: 'about', component: About },
      { path: 'contact', component: Contact },
    ]
  },

  {
    path: 'dashboard', component: Dashboard, children: [
      { path: '', redirectTo: 'summary', pathMatch: 'full' },
      { path: 'summary', component: Summary },
      { path: 'edithome', component: Edithome },
      { path: 'editprojects', component: Editprojects },
      { path: 'editskills', component: Editskills },
      { path: 'editabout', component: Editabout },
      { path: 'editcontact', component: Editcontact },
      { path: 'messages', component: MessagesComponent },
    ]
  },

  { path: '**', component: NotFound }

];
