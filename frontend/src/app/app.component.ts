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
<div style="position:relative;margin-left:auto">
<button (click)="menuOpen=!menuOpen" aria-label="Menu" style="background:none;border:1px solid #d8cdb4;border-radius:10px;width:44px;height:44px;font-size:21px;cursor:pointer;color:#0f3d2e;line-height:1">@if(menuOpen){&#10005;}@else{&#9776;}</button>
@if(menuOpen){<div style="position:absolute;right:0;top:54px;width:220px;background:#fff;border:1px solid #e7dfcf;border-radius:14px;box-shadow:0 18px 40px rgba(0,0,0,.14);padding:8px;z-index:160">
<a routerLink="/" (click)="menuOpen=false" style="display:block;padding:12px 14px;border-radius:9px;color:#0f3d2e;text-decoration:none;font-weight:600">Home</a>
<a routerLink="/shop" (click)="menuOpen=false" style="display:block;padding:12px 14px;border-radius:9px;color:#0f3d2e;text-decoration:none;font-weight:600">Shop</a>
<a routerLink="/about" (click)="menuOpen=false" style="display:block;padding:12px 14px;border-radius:9px;color:#0f3d2e;text-decoration:none;font-weight:600">About</a>
<a routerLink="/custom" (click)="menuOpen=false" style="display:block;padding:12px 14px;border-radius:9px;color:#0f3d2e;text-decoration:none;font-weight:600">Custom Order</a>
<a routerLink="/reviews" (click)="menuOpen=false" style="display:block;padding:12px 14px;border-radius:9px;color:#0f3d2e;text-decoration:none;font-weight:600">Reviews</a>
<a routerLink="/contact" (click)="menuOpen=false" style="display:block;padding:12px 14px;border-radius:9px;color:#0f3d2e;text-decoration:none;font-weight:600">Contact</a>
</div>}
</div>

</div></header>

<router-outlet></router-outlet>

<footer><div class="container" style="display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;align-items:flex-start"><div><div style="display:flex;align-items:center;gap:9px">@if(store.s.img){<img [src]="store.s.img" style="height:38px;width:38px;object-fit:cover;border-radius:50%">}<b>{{store.s.brand}}</b></div>@if(store.s.address&&store.s.address!='India'){<div style="margin-top:6px;opacity:.8">{{store.s.address}}</div>}</div><div style="width:100%;border-top:1px solid rgba(0,0,0,.12);padding-top:10px;margin-top:4px;display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between"><span>&#169; 2026 {{store.s.brand}}. All rights reserved.</span>
</div></div></footer>

<nav class="bottom-nav"><a routerLink="/"><span>&#8962;</span>Home</a><a routerLink="/shop"><span>&#128717;</span>Shop</a><a routerLink="/wishlist"><span>&#10084;</span>Wishlist@if(store.wish.length){<b>{{store.wish.length}}</b>}</a><button (click)="store.cartOpen=true"><span>&#128722;</span>Cart@if(store.cartQty()){<b>{{store.cartQty()}}</b>}</button><a routerLink="/account"><span>&#128100;</span>{{store.user?store.user.name.split(' ')[0]:'Profile'}}</a></nav><div *ngIf="store.cartOpen" (click)="store.cartOpen=false" style="position:fixed;inset:0;background:rgba(20,14,8,.45);z-index:150"></div><div class="drawer" *ngIf="store.cartOpen">
<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px"><h3 style="margin:0">Your Cart ({{store.cartQty()}})</h3><button (click)="store.cartOpen=false" style="background:none;border:0;font-size:22px;cursor:pointer;line-height:1">&#10005;</button></div>
@if(!store.cart.length){<div style="text-align:center;padding:44px 0"><p style="font-size:17px;margin-bottom:18px">Your cart is empty.</p><button class="btn btn-p" routerLink="/shop" (click)="store.cartOpen=false">Continue Shopping</button></div>}
@for(i of store.cart;track $index){<div style="display:flex;gap:12px;background:#fff;border:1px solid #e7dfcf;border-radius:14px;padding:12px;margin-bottom:12px;align-items:center">@if(i.img){<img [src]="i.img" style="width:64px;height:64px;object-fit:cover;border-radius:10px">}<div style="flex:1;min-width:0"><b style="display:block;line-height:1.3">{{i.name}}</b><span style="opacity:.75">&#8377;{{i.price}}</span><div style="display:flex;align-items:center;gap:10px;margin-top:8px"><button (click)="i.qty=i.qty>1?i.qty-1:1" style="width:30px;height:30px;border-radius:50%;border:1px solid #d8cdb4;background:#fff;cursor:pointer;font-size:16px">-</button><b>{{i.qty}}</b><button (click)="i.qty=i.qty+1" style="width:30px;height:30px;border-radius:50%;border:1px solid #d8cdb4;background:#fff;cursor:pointer;font-size:16px">+</button></div></div><div style="text-align:right"><b>&#8377;{{i.price*i.qty}}</b><button (click)="store.remove(i)" title="Remove" style="display:block;margin:10px 0 0 auto;background:none;border:0;cursor:pointer;font-size:13px;color:#b33;text-decoration:underline">Remove</button></div></div>}
@if(store.cart.length){<div style="border-top:1px solid #e3dac6;padding-top:16px;margin-top:6px"><div style="display:flex;justify-content:space-between;font-size:18px;margin-bottom:14px"><span>Total</span><b>&#8377;{{store.total()}}</b></div><button class="btn btn-p" style="width:100%" (click)="store.checkoutOpen=true;store.cartOpen=false">Checkout</button></div>}
</div>
<div class="modal" *ngIf="store.selected"><div class="modal-c">
<button (click)="store.selected=null">X</button><h3>{{store.selected.name}}</h3>
<textarea [(ngModel)]="store.note" placeholder="Personalization"></textarea>
<input type="number" [(ngModel)]="store.qty">
<button class="btn btn-p" (click)="store.addCart()">Add to Cart ₹{{store.selected.price}}</button></div></div>

<div class="modal" *ngIf="store.checkoutOpen"><div class="modal-c">
<div style="display:flex;justify-content:space-between;align-items:center"><h3 style="margin:0">Checkout</h3><button (click)="store.checkoutOpen=false" style="background:none;border:0;font-size:22px;cursor:pointer;line-height:1">&#10005;</button></div>
<label>Full Name</label><input [(ngModel)]="store.order.name" placeholder="Your full name">
<label>Phone / WhatsApp</label><input [(ngModel)]="store.order.phone" placeholder="10-digit mobile number" inputmode="tel">
<label>Email (optional)</label><input [(ngModel)]="store.order.email" placeholder="you@example.com">
<label>Address</label><textarea [(ngModel)]="store.order.address" placeholder="House no, street, area"></textarea>
<div style="display:flex;gap:12px"><div style="flex:1"><label>City</label><input [(ngModel)]="store.order.city" placeholder="City"></div><div style="flex:1"><label>Pincode</label><input [(ngModel)]="store.order.pincode" placeholder="Pincode" inputmode="numeric"></div></div>
<label>Payment Method</label>
<div style="display:flex;gap:12px;margin:8px 0 14px">
<button (click)="store.order.payMethod='upi'" [style.border]="store.order.payMethod=='upi'?'2px solid #0f3d2e':'1px solid #d8cdb4'" [style.background]="store.order.payMethod=='upi'?'#eef5ef':'#fff'" style="flex:1;padding:14px;border-radius:12px;cursor:pointer;font-family:inherit"><b>UPI</b><br><small>Pay now</small></button>
<button (click)="store.order.payMethod='cod'" [style.border]="store.order.payMethod=='cod'?'2px solid #0f3d2e':'1px solid #d8cdb4'" [style.background]="store.order.payMethod=='cod'?'#eef5ef':'#fff'" style="flex:1;padding:14px;border-radius:12px;cursor:pointer;font-family:inherit"><b>Cash on Delivery</b><br><small>Pay at your door</small></button>
</div>
@if(store.order.payMethod=='upi'){<div style="text-align:center;background:#fbf8f1;border:1px solid #e7dfcf;border-radius:14px;padding:18px;margin-bottom:14px">@if(store.s.upi){<p style="margin:0 0 10px">Scan and pay <b>&#8377;{{store.total()}}</b></p><img [src]="store.upiQr()" style="width:200px;height:200px;max-width:100%"><p style="margin:10px 0 0"><b>{{store.s.upi}}</b></p>}@else{<p style="margin:0">UPI details will be shared on WhatsApp after you place the order.</p>}<label style="text-align:left">UTR / Reference Number</label><input [(ngModel)]="store.order.utr" placeholder="12-digit reference number"></div>}
<div style="display:flex;justify-content:space-between;font-size:18px;margin:14px 0"><span>Total</span><b>&#8377;{{store.total()}}</b></div>
<button class="btn btn-p" style="width:100%" (click)="store.placeOrder()">Place Order</button>
</div></div>
<div class="modal" *ngIf="store.loginOpen"><div class="modal-c" style="max-width:420px">
<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><h3 style="margin:0">Admin Sign In</h3><button (click)="store.loginOpen=false" style="background:none;border:0;font-size:22px;cursor:pointer;line-height:1">&#10005;</button></div>
<p style="margin:0 0 14px;opacity:.7">Enter the admin password to open the studio panel.</p>
<label>Password</label>
<div style="position:relative"><input [type]="showPass?'text':'password'" [(ngModel)]="password" placeholder="Admin password" style="padding-right:64px" (keyup.enter)="store.login(password)"><button type="button" (click)="showPass=!showPass" style="position:absolute;right:8px;top:50%;transform:translateY(-50%);background:none;border:0;color:#0f3d2e;font-family:inherit;font-weight:600;cursor:pointer">{{showPass?'Hide':'View'}}</button></div>
<button class="btn btn-p" style="width:100%;margin-top:18px" (click)="store.login(password)">Login</button>
</div></div>
</ng-container>

<router-outlet *ngIf="isAdmin"></router-outlet>
`})
export class AppComponent{ menuOpen=false;
  showPass=false; password='';
  constructor(public store:StoreService, private router:Router){}
  get isAdmin(){ return this.router.url.startsWith('/admin'); }
}
