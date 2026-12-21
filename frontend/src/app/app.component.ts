import {Component} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {Router,RouterLink,RouterLinkActive,RouterOutlet} from '@angular/router';
import {StoreService} from './store.service';

@Component({selector:'app-root',standalone:true,
imports:[CommonModule,FormsModule,RouterLink,RouterLinkActive,RouterOutlet],
template:`
<ng-container *ngIf="!isAdmin">
<header><div class="container nav">
<a class="brand" routerLink="/" style="display:flex;align-items:center;gap:10px">@if(store.s.img){<img [src]="store.s.img" alt="logo" style="height:46px;width:46px;object-fit:cover;border-radius:50%">}{{store.s.brand}}</a>
<div class="links"><a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">Home</a>
<a routerLink="/shop" routerLinkActive="active">Shop</a>
<a routerLink="/about" routerLinkActive="active">About</a>
<a routerLink="/custom" routerLinkActive="active">Custom</a>
<a routerLink="/reviews" routerLinkActive="active">Reviews</a>
<a routerLink="/contact" routerLinkActive="active">Contact</a>
</div>
<div class="head-actions" style="display:flex;gap:8px;margin-left:auto;align-items:center"><button class="btn btn-o" routerLink="/wishlist" style="padding:10px 16px">&#10084; {{store.wish.length}}</button><button class="btn btn-o" (click)="store.cartOpen=true">Cart {{store.cartQty()}}</button></div>
</div></header>

<router-outlet></router-outlet>

<footer><div class="container" style="display:flex;flex-wrap:wrap;gap:18px;justify-content:space-between;align-items:flex-start"><div><div style="display:flex;align-items:center;gap:9px">@if(store.s.img){<img [src]="store.s.img" style="height:38px;width:38px;object-fit:cover;border-radius:50%">}<b>{{store.s.brand}}</b></div><div style="margin-top:8px;opacity:.8">{{store.s.address}}</div></div><div style="display:flex;flex-wrap:wrap;gap:16px"><a routerLink="/">Home</a><a routerLink="/shop">Shop</a><a routerLink="/about">About</a><a routerLink="/custom">Custom</a><a routerLink="/reviews">Reviews</a><a routerLink="/contact">Contact</a></div><div style="width:100%;border-top:1px solid rgba(0,0,0,.12);padding-top:12px;display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between"><span>&#169; 2026 {{store.s.brand}}. All rights reserved.</span>
<a href="#" (click)="store.loginOpen=true;$event.preventDefault()">Studio Login</a></div></div></footer>

<div class="drawer" *ngIf="store.cartOpen"><button (click)="store.cartOpen=false">X</button>
<h3>Cart</h3><div *ngFor="let i of store.cart">{{i.name}} x{{i.qty}} ₹{{i.price*i.qty}}
<button (click)="store.remove(i)">Remove</button></div>
<h3>Total ₹{{store.total()}}</h3>
<button class="btn btn-p" (click)="store.checkoutOpen=true;store.cartOpen=false">Checkout</button></div>

<div class="modal" *ngIf="store.selected"><div class="modal-c">
<button (click)="store.selected=null">X</button><h3>{{store.selected.name}}</h3>
<textarea [(ngModel)]="store.note" placeholder="Personalization"></textarea>
<input type="number" [(ngModel)]="store.qty">
<button class="btn btn-p" (click)="store.addCart()">Add to Cart ₹{{store.selected.price}}</button></div></div>

<div class="modal" *ngIf="store.checkoutOpen"><div class="modal-c">
<button (click)="store.checkoutOpen=false">X</button><h3>Checkout</h3>
<input [(ngModel)]="store.order.name" placeholder="Name">
<input [(ngModel)]="store.order.phone" placeholder="Phone">
<input [(ngModel)]="store.order.email" placeholder="Email">
<textarea [(ngModel)]="store.order.address" placeholder="Address"></textarea>
<input [(ngModel)]="store.order.city" placeholder="City">
<input [(ngModel)]="store.order.pincode" placeholder="Pincode">
<select [(ngModel)]="store.order.payMethod">
<option value="razorpay">Razorpay</option><option value="upi">UPI WhatsApp</option>
<option value="cod">COD</option></select>
<p>Total ₹{{store.total()}}</p>
<button class="btn btn-p" (click)="store.placeOrder()">Place Order</button></div></div>

<div class="modal" *ngIf="store.loginOpen"><div class="modal-c"><h3>Admin Login</h3>
<input [type]="showPass?'text':'password'" [(ngModel)]="password">
<button type="button" (click)="showPass=!showPass">{{showPass?'Hide':'View'}}</button>
<button class="btn btn-p" (click)="store.login(password)">Login</button></div></div>
</ng-container>

<router-outlet *ngIf="isAdmin"></router-outlet>
`})
export class AppComponent{
  showPass=false; password='';
  constructor(public store:StoreService, private router:Router){}
  get isAdmin(){ return this.router.url.startsWith('/admin'); }
}
