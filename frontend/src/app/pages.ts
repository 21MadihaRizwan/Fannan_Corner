import {Component} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {RouterLink} from '@angular/router';
import {StoreService} from './store.service';

const productCard = `
<div class="grid"><div class="card" *ngFor="let p of list"><button (click)="store.toggleWish(p)" [style.color]="store.inWish(p)?'#d33':'#bbb'" style="position:absolute;top:10px;right:10px;z-index:2;width:38px;height:38px;border-radius:50%;border:1px solid #e3dac6;background:#fff;font-size:19px;cursor:pointer;line-height:1">&#10084;</button>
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
<div class="brand" style="color:#fff;display:flex;align-items:center;gap:9px">@if(store.s.img){<img [src]="store.s.img" style="height:38px;width:38px;object-fit:cover;border-radius:50%">}{{store.s.brand}}</div>
<button (click)="panel='products'">Products</button>
<button (click)="panel='content'">Content</button>
<button (click)="panel='testi'">Testimonials</button>
<button (click)="showOrders()">Orders</button>
<button (click)="showInquiries()">Inquiries</button>
<button routerLink="/">Back to Site</button></aside>
<main style="padding:36px">
<div *ngIf="panel=='products'"><h2>Products & Pricing</h2>
<button class="btn btn-p" (click)="edit={name:'',category:'calligraphy',price:0,tag:'',desc:'',img:''}">+ Add</button>
<table><ng-container *ngFor="let p of store.products"><tr [style.background]="edit?.id==p.id?'#e7f2e9':''"><td>{{p.name}}</td><td>₹{{p.price}}</td>
<td><button (click)="edit=edit?.id==p.id?null:p">{{edit?.id==p.id?'Close':'Edit'}}</button><button (click)="store.delProduct(p)">Delete</button></td></tr><tr *ngIf="edit?.id==p.id"><td colspan="3" style="background:#fbf8f1;text-align:left"><ng-container *ngTemplateOutlet="ef"></ng-container></td></tr></ng-container></table>
<ng-template #ef><div *ngIf="edit"><h3 style="margin:6px 0 12px">{{edit.id?'Editing: '+edit.name:'New Product'}}</h3><label>Product Name</label><input [(ngModel)]="edit.name">
<label>Category</label><select [(ngModel)]="edit.category"><option *ngFor="let c of store.cats" [value]="c[0]">{{c[1]}}</option></select>
<label>Price (Rs)</label><input type="number" [(ngModel)]="edit.price"><label>Tag</label><input [(ngModel)]="edit.tag" placeholder="e.g. Bestseller">
<label>Description</label><textarea [(ngModel)]="edit.desc"></textarea><label>Product Photo</label>
<input type="file" (change)="store.upload($event,edit)">
<img *ngIf="edit.img" [src]="edit.img" width="160"><input [(ngModel)]="edit.img">
<button class="btn btn-p" (click)="saveEdit()">Save</button></div></ng-template><div *ngIf="edit&&!edit.id"><ng-container *ngTemplateOutlet="ef"></ng-container></div></div>
<div *ngIf="panel=='content'"><h2>Content</h2>
<label>Logo</label><input type="file" accept="image/*" (change)="store.upload($event,store.s)">@if(store.s.img){<img [src]="store.s.img" style="height:60px;display:block;margin:8px 0">}<label>Brand name</label><input [(ngModel)]="store.s.brand"><label>Hero text (home page ki pehli line)</label><textarea [(ngModel)]="store.s.heroLead"></textarea>
<label>Email</label><input [(ngModel)]="store.s.email"><label>Phone / WhatsApp</label><input [(ngModel)]="store.s.phone"><label>UPI ID (checkout QR ke liye)</label><input [(ngModel)]="store.s.upi" placeholder="e.g. 9876543210@paytm"><label>Address</label><input [(ngModel)]="store.s.address">
<button class="btn btn-p" (click)="store.saveSettings()">Save</button></div>
<div *ngIf="panel=='testi'"><h2>Testimonials</h2>
<div *ngFor="let t of store.testimonials">{{t.name}} {{t.text}}
<button (click)="store.delTesti(t)">Delete</button></div>
<label>Customer Name</label><input [(ngModel)]="newT.name" placeholder="e.g. Ayesha Khan"><label>City</label><input [(ngModel)]="newT.loc" placeholder="e.g. Mumbai"><label>Review</label><textarea [(ngModel)]="newT.text" placeholder="What the customer said"></textarea>
<button class="btn btn-p" (click)="store.addTesti(newT)">Add</button></div>
<div *ngIf="panel=='orders'"><h2>Orders</h2>@if(!orders?.length){<p>No orders yet.</p>}@for(o of orders;track $index){<div style="background:#fff;border:1px solid #e7dfcf;border-radius:14px;padding:16px;margin:0 0 12px;text-align:left"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><b style="font-size:16px">Order #{{o.id}}</b><span style="background:#eef5ef;color:#0f3d2e;padding:3px 11px;border-radius:20px;font-size:12px;text-transform:capitalize">{{o.status}}</span></div><b style="display:block;margin-top:12px;font-size:17px">{{o.data?.name}}</b><a [href]="'tel:'+o.data?.phone" style="display:block;margin:5px 0;color:#0f3d2e;font-weight:600;text-decoration:none">{{o.data?.phone}}</a><div style="color:#555;line-height:1.45">{{o.data?.address}}<br>{{o.data?.city}} - {{o.data?.pincode}}</div><div style="border-top:1px solid #eee3cf;margin-top:12px;padding-top:10px">@for(i of o.data?.items;track $index){<div style="display:flex;justify-content:space-between;gap:12px;padding:4px 0"><span>{{i.name}} x {{i.qty}}</span><b>&#8377;{{i.price*i.qty}}</b></div>@if(i.note){<small style="display:block;opacity:.7">Note: {{i.note}}</small>}}</div><div style="display:flex;justify-content:space-between;border-top:1px solid #eee3cf;margin-top:10px;padding-top:12px;font-size:17px"><span>Total</span><b>&#8377;{{o.data?.total}}</b></div><div style="margin-top:8px;color:#555">Payment: <b style="text-transform:uppercase">{{o.data?.payMethod}}</b>@if(o.data?.utr){<span> | UTR: {{o.data?.utr}}</span>}</div><small style="display:block;margin-top:6px;opacity:.65">{{o.created_at|date:'dd MMM yyyy, h:mm a'}}</small><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px">@if(o.status=='pending'&&o.data?.payMethod=='upi'){<button (click)="setStatus(o,'confirmed')" style="flex:1;padding:11px;border:0;border-radius:10px;background:#0f3d2e;color:#fff;font-family:inherit;font-weight:600;cursor:pointer">Verify Payment</button>}@if(o.status=='pending'&&o.data?.payMethod=='cod'){<button (click)="setStatus(o,'confirmed')" style="flex:1;padding:11px;border:0;border-radius:10px;background:#0f3d2e;color:#fff;font-family:inherit;font-weight:600;cursor:pointer">Confirm Order</button>}@if(o.status=='confirmed'){<button (click)="setStatus(o,'shipped')" style="flex:1;padding:11px;border:0;border-radius:10px;background:#0f3d2e;color:#fff;font-family:inherit;font-weight:600;cursor:pointer">Mark Shipped</button>}@if(o.status=='shipped'){<button (click)="setStatus(o,'delivered')" style="flex:1;padding:11px;border:0;border-radius:10px;background:#0f3d2e;color:#fff;font-family:inherit;font-weight:600;cursor:pointer">Mark Delivered</button>}@if(o.status!='cancelled'&&o.status!='delivered'){<button (click)="setStatus(o,'cancelled')" style="padding:11px 16px;border:1px solid #d9a7a7;border-radius:10px;background:#fff;color:#b33;font-family:inherit;font-weight:600;cursor:pointer">Cancel</button>}</div></div>}</div>
<div *ngIf="panel=='inq'"><h2>Inquiries</h2>@if(!inquiries?.length){<p>No inquiries yet.</p>}@for(q of inquiries;track $index){<div style="background:#fff;border:1px solid #e7dfcf;border-radius:14px;padding:16px;margin:0 0 12px"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><b style="font-size:17px">{{q.data?.name}}</b><span style="background:#eef5ef;color:#0f3d2e;padding:3px 11px;border-radius:20px;font-size:12px;text-transform:capitalize">{{q.status}}</span></div><a [href]="'tel:'+q.data?.phone" style="display:block;margin:8px 0 4px;color:#0f3d2e;font-weight:600;text-decoration:none">{{q.data?.phone}}</a><p style="margin:4px 0;color:#444">{{q.data?.message}}</p><small style="opacity:.65">{{q.created_at|date:'dd MMM yyyy, h:mm a'}}</small></div>}</div>
</main></div>`})
export class AdminPage{
  panel='products'; edit:any; newT:any={}; orders:any; inquiries:any; setStatus(o:any,s:string){ if(s=='cancelled'&&!confirm('Cancel this order?'))return; this.store.setOrderStatus(o,s,()=>this.showOrders()); } showOrders(){this.panel='orders';this.store.loadOrders((d:any)=>this.orders=d)} showInquiries(){this.panel='inq';this.store.loadInquiries((d:any)=>this.inquiries=d)} saveEdit(){this.store.saveProduct(this.edit,()=>this.edit=null)}
  constructor(public store:StoreService){}
}

@Component({standalone:true,imports:[CommonModule,RouterLink],template:`<section class="container"><h2>Wishlist</h2>@if(!list.length){<p style="text-align:center;padding:30px 0">Your wishlist is empty. Tap the heart on any product to save it here.</p><p style="text-align:center"><a class="btn btn-p" routerLink="/shop">Continue Shopping</a></p>}`+productCard+`</section>`})
export class WishlistPage{constructor(public store:StoreService){} get list(){return this.store.products.filter(p=>this.store.inWish(p))}}
