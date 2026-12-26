import {Injectable} from '@angular/core';
import {Router} from '@angular/router';
import {ApiService} from './api.service';
declare const Razorpay:any;

@Injectable({providedIn:'root'})
export class StoreService{
  s:any={}; products:any[]=[]; testimonials:any[]=[]; cart:any[]=[];
  cats=[['calligraphy','Calligraphy'],['resin','Resin'],['hampers','Hampers'],['parcha','Parcha']];
  selected:any; note=''; qty=1; cartOpen=false; checkoutOpen=false; loginOpen=false;
  order:any={payMethod:'upi'}; user:any=JSON.parse(localStorage.getItem('cuser')||'null');

  constructor(private api:ApiService, private router:Router){ this.load(); if(this.user){this.order.name=this.user.name;this.order.phone=this.user.phone;this.order.email=this.user.email;} }

  load(){
    this.api.get('/products').subscribe((d:any)=>this.products=d);
    this.api.get('/testimonials').subscribe((d:any)=>this.testimonials=d);
    this.api.get('/settings').subscribe((d:any)=>{this.s=d; if(d.img){let l=document.querySelector('link[rel*=icon]') as HTMLLinkElement; if(!l){l=document.createElement('link');l.rel='icon';document.head.appendChild(l);} l.href=d.img;}});
  }
  wish:number[]=JSON.parse(localStorage.getItem('wish')||'[]'); inWish(p:any){return this.wish.includes(p.id)} toggleWish(p:any){this.wish=this.inWish(p)?this.wish.filter(x=>x!=p.id):[...this.wish,p.id];localStorage.setItem('wish',JSON.stringify(this.wish));} cartQty(){ return this.cart.reduce((a,i)=>a+i.qty,0); }
  total(){ return this.cart.reduce((a,i)=>a+i.price*i.qty,0); }
  addCart(){ this.cart.push({...this.selected,qty:this.qty,note:this.note}); this.selected=null; this.cartOpen=true; }
  remove(i:any){ this.cart=this.cart.filter(x=>x!=i); }
  sendInquiry(inq:any){ this.api.post('/inquiries',inq).subscribe(()=>alert('Sent')); }
  upiQr(){ const u='upi://pay?pa='+(this.s.upi||'')+'&pn='+encodeURIComponent(this.s.brand||'Fannan Corner')+'&am='+this.total()+'&cu=INR'; return 'https://api.qrserver.com/v1/create-qr-code/?size=220x220&data='+encodeURIComponent(u); }
  placeOrder(){
    if(!this.order.name||!this.order.phone||!this.order.address){alert('Please fill your name, phone and address.');return;}
    if(this.order.payMethod=='upi'&&!this.order.utr){alert('Please enter the UTR / reference number after paying.');return;}
    const p={...this.order,items:this.cart,total:this.total()};
    this.saveOrder(p);
  }
  saveOrder(p:any){ (this.user?this.api.cpost('/orders',p):this.api.post('/orders',p)).subscribe({next:(r:any)=>{alert('Order placed successfully. Order #'+r.id);this.cart=[];this.checkoutOpen=false;this.order={payMethod:'upi'};},error:()=>alert('Order could not be placed. Please try again.')}); }
  authDone(r:any){ localStorage.setItem('ctoken',r.token); localStorage.setItem('cuser',JSON.stringify(r.user)); this.user=r.user; this.order.name=r.user.name; this.order.phone=r.user.phone; this.order.email=r.user.email; }
  signup(f:any,done:()=>void){ this.api.post('/auth/signup',f).subscribe({next:(r:any)=>{this.authDone(r);done();},error:(e:any)=>alert(e.error?.error||'Sign up failed. Please try again.')}); }
  customerLogin(f:any,done:()=>void){ this.api.post('/auth/login',f).subscribe({next:(r:any)=>{this.authDone(r);done();},error:(e:any)=>alert(e.error?.error||'Sign in failed. Please try again.')}); }
  logout(){ localStorage.removeItem('ctoken'); localStorage.removeItem('cuser'); this.user=null; }
  loadMyOrders(cb:(d:any)=>void){ this.api.cget('/my/orders').subscribe({next:cb,error:()=>cb([])}); }  login(password:string){
    this.api.post('/admin/login',{password}).subscribe({
      next:(r:any)=>{ localStorage.setItem('token',r.token); this.loginOpen=false; this.router.navigate(['/admin']); },
      error:()=>alert('Wrong')});
  }
  upload(e:any,edit:any){ if(!e.target.files[0])return; this.api.upload(e.target.files[0]).subscribe({next:(r:any)=>edit.img=r.url,error:()=>alert('Photo upload fail. Backend chal raha hai?')}); }
  saveProduct(edit:any,done:()=>void){
    (edit.id?this.api.aput('/admin/products/'+edit.id,edit):this.api.apost('/admin/products',edit))
      .subscribe({next:()=>{ done(); this.load(); },error:()=>alert('Save fail. Backend ya login check karo.')});
  }
  delProduct(p:any){ this.api.adel('/admin/products/'+p.id).subscribe(()=>this.load()); }
  saveSettings(){ this.api.aput('/admin/settings',this.s).subscribe(()=>alert('Saved')); }
  addTesti(t:any){ this.api.apost('/admin/testimonials',t).subscribe(()=>this.load()); }
  delTesti(t:any){ this.api.adel('/admin/testimonials/'+t.id).subscribe(()=>this.load()); }
  setOrderStatus(o:any,status:string,cb:()=>void){ this.api.aput('/admin/orders/'+o.id+'/status',{status}).subscribe({next:cb,error:()=>alert('Status update fail. Backend restart kiya?')}); } loadOrders(cb:(d:any)=>void){ this.api.aget('/admin/orders').subscribe(cb); }
  loadInquiries(cb:(d:any)=>void){ this.api.aget('/admin/inquiries').subscribe(cb); }
}
