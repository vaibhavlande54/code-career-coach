// Copyright (c) 2026 Vaibhav Lande. SPDX-License-Identifier: GPL-3.0-only
package com.codecareercoach.mobile;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.*;
import android.widget.Toast;
import java.io.*;
import java.nio.charset.StandardCharsets;
import java.util.*;

public final class MainActivity extends Activity {
 private static final String HOST="appassets.androidplatform.net";
 private static final String ENTRY="https://"+HOST+"/assets/index.html";
 private static final int OPEN=32,SAVE=33;
 private static final Set<String> REFERENCES=new HashSet<>(Arrays.asList("docs.python.org","dev.java","developer.mozilla.org","www.typescriptlang.org","gnu-c-language-manual.github.io","isocpp.github.io","learn.microsoft.com","go.dev","doc.rust-lang.org","kotlinlang.org","docs.swift.org","www.php.net","www.ruby-lang.org","www.postgresql.org","cran.r-project.org","www.gnu.org","dart.dev","services.google.com","careers.microsoft.com","www.amazon.jobs","www.tcs.com","www.infosys.com","www.accenture.com","www.ibm.com","www.capgemini.com","careers.cognizant.com","careers.wipro.com","www.deloitte.com"));
 private WebView web;
 private ValueCallback<Uri[]> chooser;
 private final CoachBridge bridge=new CoachBridge();
 @Override public void onCreate(Bundle state){
  super.onCreate(state);
  web=new WebView(this);setContentView(web);
  WebSettings s=web.getSettings();s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);s.setAllowFileAccess(false);s.setAllowFileAccessFromFileURLs(false);s.setAllowUniversalAccessFromFileURLs(false);s.setAllowContentAccess(true);s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);s.setJavaScriptCanOpenWindowsAutomatically(false);s.setSupportMultipleWindows(false);s.setSafeBrowsingEnabled(true);WebView.setWebContentsDebuggingEnabled(false);
  web.addJavascriptInterface(bridge,"CoachAndroid");
  web.setWebViewClient(new WebViewClient(){
   @Override public WebResourceResponse shouldInterceptRequest(WebView view,WebResourceRequest r){return isLocal(r.getUrl())&&"GET".equals(r.getMethod())?asset(r.getUrl()):denied();}
   @Override public boolean shouldOverrideUrlLoading(WebView view,WebResourceRequest r){
    if(!r.isForMainFrame())return true;
    Uri u=r.getUrl();
    if(isPage(u))return false;
    if(r.hasGesture()&&isReference(u))openReference(u);
    return true;
   }
  });
  web.setWebChromeClient(new WebChromeClient(){
   @Override public boolean onShowFileChooser(WebView view,ValueCallback<Uri[]> callback,FileChooserParams params){
    if(chooser!=null)chooser.onReceiveValue(null);
    chooser=callback;
    Intent i=new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("text/plain").addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
    try{startActivityForResult(i,OPEN);}catch(ActivityNotFoundException e){chooser.onReceiveValue(null);chooser=null;toast("No file picker available.");}return true;
   }
  });
  web.loadUrl(ENTRY);
 }
 private static boolean isLocal(Uri u){return "https".equals(u.getScheme())&&HOST.equals(u.getHost())&&u.getPort()==-1&&u.getUserInfo()==null;}
 private static boolean isPage(Uri u){if(!isLocal(u))return false;String path=u.getPath();return "/assets/".equals(path)||"/assets/index.html".equals(path)||"/assets/learn.html".equals(path)||"/assets/practice.html".equals(path);}
 private static boolean isReference(Uri u){return "https".equals(u.getScheme())&&REFERENCES.contains(u.getHost())&&u.getPort()==-1&&u.getUserInfo()==null;}
 private void openReference(Uri u){if(!isReference(u))return;runOnUiThread(()->{try{startActivity(new Intent(Intent.ACTION_VIEW,u));}catch(ActivityNotFoundException e){toast("No browser is installed.");}});}
 private WebResourceResponse asset(Uri u){
  String path=u.getPath();if(path==null||!path.startsWith("/assets/"))return denied();String name=path.substring(8);
  if(name.isEmpty())name="index.html";
  // Only flat, bundled files. Reject subdirectories, path traversal and arbitrary URL input.
  if(!name.matches("[A-Za-z0-9_-]+\\.(html|mjs|css|txt)"))return denied();
  String ext=name.substring(name.lastIndexOf('.')+1);
  String mime=ext.equals("html")?"text/html":ext.equals("mjs")?"application/javascript":ext.equals("css")?"text/css":"text/plain";
  HashMap<String,String> headers=new HashMap<>();
  headers.put("X-Content-Type-Options","nosniff");
  headers.put("Content-Security-Policy","default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; connect-src 'none'; object-src 'none'; frame-src 'none'; base-uri 'self'; form-action 'none'");
  try{return new WebResourceResponse(mime,"UTF-8",200,"OK",headers,getAssets().open("web/"+name));}catch(IOException e){return denied();}
 }
 private WebResourceResponse denied(){return new WebResourceResponse("text/plain","UTF-8",403,"Forbidden",Collections.emptyMap(),new ByteArrayInputStream("Unavailable".getBytes(StandardCharsets.UTF_8)));}
 private void toast(String msg){runOnUiThread(()->Toast.makeText(this,msg,Toast.LENGTH_LONG).show());}
 @Override protected void onActivityResult(int request,int result,Intent data){
  super.onActivityResult(request,result,data);
  if(request==OPEN){ValueCallback<Uri[]> cb=chooser;chooser=null;if(cb!=null)cb.onReceiveValue(result==RESULT_OK&&data!=null&&data.getData()!=null?new Uri[]{data.getData()}:null);}
  if(request==SAVE){
   final byte[] bytes=bridge.take();final Uri destination=data==null?null:data.getData();
   if(result==RESULT_OK&&destination!=null&&bytes!=null)new Thread(()->{
    try(OutputStream out=getContentResolver().openOutputStream(destination,"w")){if(out==null)throw new IOException("No storage provider");out.write(bytes);out.flush();toast("Report saved.");}
    catch(IOException|SecurityException e){toast("Could not save report.");}
   },"CoachReport").start();
  }
 }
 @Override public void onBackPressed(){if(web.canGoBack())web.goBack();else new AlertDialog.Builder(this).setMessage("Close Code & Career Coach? Unsaved answers will be lost.").setNegativeButton("Stay",null).setPositiveButton("Close",(dlg,which)->finish()).show();}
 @Override protected void onDestroy(){if(chooser!=null){chooser.onReceiveValue(null);chooser=null;}bridge.take();if(web!=null){web.removeJavascriptInterface("CoachAndroid");web.destroy();}super.onDestroy();}
 public final class CoachBridge {
  private byte[] pending;
  synchronized byte[] take(){byte[] bytes=pending;pending=null;return bytes;}
  @JavascriptInterface public synchronized boolean saveReport(String name,String mime,String text){
   if(pending!=null||text==null||text.length()>2000000||name==null||name.length()>160)return false;
   if(!name.matches("[A-Za-z0-9_-]+\\.(txt|json)"))return false;
   String type=name.endsWith(".json")?"application/json":"text/plain";
   pending=text.getBytes(StandardCharsets.UTF_8);
   if(pending.length>3000000){pending=null;return false;}
   runOnUiThread(()->{try{Intent i=new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType(type).putExtra(Intent.EXTRA_TITLE,name).addFlags(Intent.FLAG_GRANT_WRITE_URI_PERMISSION);startActivityForResult(i,SAVE);}catch(ActivityNotFoundException e){take();toast("No file save provider available.");}});
   return true;
  }
  @JavascriptInterface public void openOfficialGuide(String url){if(url==null||url.length()>2000)return;Uri u=Uri.parse(url);if(isReference(u))openReference(u);}
 }
}
