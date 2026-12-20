import {Component} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {RouterLink} from '@angular/router';
import {StoreService} from './store.service';

const productCard = `
<div class="grid"><div class="card" *ngFor="let p of list">
<img *ngIf="p.img" [src]="p.img"><div class="ph" *ngIf="!p.img">✒</div>
<div class="card-b"><h3>{{p.name}}</h3><p>{{p.desc}}</p>
<span class="price">₹{{p.price}}</span>
<button class="btn btn-p" (click)="store.selected=p">+</button></div></div></div>`;

@Component({standalone:true,imports:[CommonModule,RouterLink],template:`
<section class="container hero"><div><div class="eyebrow">Handcrafted in India</div>
<h1>Where Every Stroke <i>Tells a Story</i></h1><p>{{store.s.heroLead}}</p><br>
<a class="btn btn-p" routerLink="/shop">Shop Now</a></div>
<div class="hero-art">Fannan Corner</div></section>
<section class="container"><h2>Featured Pieces</h2>${productCard}
<p style="text-align:center;margin-top:34px"><a class="btn btn-o" routerLink="/shop">View All Products</a></p>
</section>`})
export class HomePage{
  constructor(public store:StoreService){}
  get list(){ return this.store.products.slice(0,4); }
}

@Component({standalone:true,imports:[CommonModule],template:`
<section class="container"><h2>Shop Handmade Art</h2>
<button class="tab" [class.on]="cat=='all'" (click)="cat='all'">All</button>
<button class="tab" *ngFor="let c of store.cats" [class.on]="cat==c[0]" (click)="cat=c[0]">{{c[1]}}</button>
${productCard}</section>`})
export class ShopPage{
  cat='all';
  constructor(public store:StoreService){}
  get list(){ return this.cat=='all'?this.store.products:this.store.products.filter(p=>p.category==this.cat); }
}

@Component({standalone:true,template:`
<section class="container"><div class="eyebrow">Our Story</div><h2>About Fannan Corner</h2>
<p style="max-width:720px;font-size:18px;color:#5a4d3d">Fannan Corner is a small handmade studio from India. Every piece of calligraphy, resin art and heritage Parcha is made by hand, slowly and carefully, so no two pieces are ever exactly the same. We make gifts that carry a name, a memory and a story.</p>
</section>`})
export class AboutPage{}

@Component({standalone:true,imports:[CommonModule],template:`
<section class="container"><h2>Reviews</h2><div class="grid">
<div class="card" *ngFor="let t of store.testimonials"><div class="card-b">★★★★★
<p>{{t.text}}</p><b>{{t.name}}</b> {{t.loc}}</div></div></div></section>`})
export class ReviewsPage{ constructor(public store:StoreService){} }

@Component({standalone:true,imports:[FormsModule],template:`
<section class="container"><h2>Contact / Custom Order</h2>
<input [(ngModel)]="inq.name" placeholder="Name">
<input [(ngModel)]="inq.phone" placeholder="WhatsApp">
<textarea [(ngModel)]="inq.message" placeholder="Tell us what you want made"></textarea>
<button class="btn btn-p" (click)="store.sendInquiry(inq)">Send</button>
<p style="margin-top:18px">Fannan Corner - {{store.s.address}}</p></section>`})
export class ContactPage{
  inq:any={};
  constructor(public store:StoreService){}
}

@Component({standalone:true,imports:[CommonModule,FormsModule,RouterLink],template:`
<div class="admin"><aside class="side">
<div class="brand" style="color:#fff">{{store.s.brand}}</div>
<button (click)="panel='products'">Products</button>
<button (click)="panel='content'">Content</button>
<button (click)="panel='testi'">Testimonials</button>
<button (click)="showOrders()">Orders</button>
<button (click)="showInquiries()">Inquiries</button>
<button routerLink="/">Back to Site</button></aside>
<main style="padding:36px">
<div *ngIf="panel=='products'"><h2>Products & Pricing</h2>
<button class="btn btn-p" (click)="edit={name:'',category:'calligraphy',price:0,tag:'',desc:'',img:''}">+ Add</button>
<table><tr *ngFor="let p of store.products"><td>{{p.name}}</td><td>₹{{p.price}}</td>
<td><button (click)="edit=p">Edit</button><button (click)="store.delProduct(p)">Delete</button></td></tr></table>
<div *ngIf="edit"><input [(ngModel)]="edit.name">
<select [(ngModel)]="edit.category"><option *ngFor="let c of store.cats" [value]="c[0]">{{c[1]}}</option></select>
<input type="number" [(ngModel)]="edit.price"><input [(ngModel)]="edit.tag">
<textarea [(ngModel)]="edit.desc"></textarea><label>Cloudinary Photo</label>
<input type="file" (change)="store.upload($event,edit)">
<img *ngIf="edit.img" [src]="edit.img" width="160"><input [(ngModel)]="edit.img">
<button class="btn btn-p" (click)="saveEdit()">Save</button></div></div>
<div *ngIf="panel=='content'"><h2>Content</h2>
<label>Logo</label><input type="file" accept="image/*" (change)="store.upload($event,store.s)">@if(store.s.img){<img [src]="store.s.img" style="height:60px;display:block;margin:8px 0">}<label>Brand name</label><input [(ngModel)]="store.s.brand"><textarea [(ngModel)]="store.s.heroLead"></textarea>
<input [(ngModel)]="store.s.email"><input [(ngModel)]="store.s.phone"><input [(ngModel)]="store.s.address">
<button class="btn btn-p" (click)="store.saveSettings()">Save</button></div>
<div *ngIf="panel=='testi'"><h2>Testimonials</h2>
<div *ngFor="let t of store.testimonials">{{t.name}} {{t.text}}
<button (click)="store.delTesti(t)">Delete</button></div>
<input [(ngModel)]="newT.name"><input [(ngModel)]="newT.loc"><textarea [(ngModel)]="newT.text"></textarea>
<button class="btn btn-p" (click)="store.addTesti(newT)">Add</button></div>
<div *ngIf="panel=='orders'"><pre>{{orders|json}}</pre></div>
<div *ngIf="panel=='inq'"><pre>{{inquiries|json}}</pre></div>
</main></div>`})
export class AdminPage{
  panel='products'; edit:any; newT:any={}; orders:any; inquiries:any; showOrders(){this.panel='orders';this.store.loadOrders((d:any)=>this.orders=d)} showInquiries(){this.panel='inq';this.store.loadInquiries((d:any)=>this.inquiries=d)} saveEdit(){this.store.saveProduct(this.edit,()=>this.edit=null)}
  constructor(public store:StoreService){}
}
