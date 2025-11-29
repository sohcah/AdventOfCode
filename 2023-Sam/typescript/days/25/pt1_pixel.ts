// A couple of magic percentages
import * as fs from "fs";

const GENERAL_CUTOFF = 0.8;
const EARLY_CUTOFF = 0.5;

import { output, loadLines } from "aocutils";
import { PNG } from "pngjs";

const connectionsList = loadLines()
  .map((i) => i.split(/: /g))
  .flatMap((i) => i[1].split(" ").map((j) => [i[0], j]));

let connections: Record<string, string[]> = {};
for (const conn of connectionsList) {
  connections[conn[0]] ??= [];
  connections[conn[1]] ??= [];
}

connections = Object.fromEntries(
  Object.keys(connections)
    .map(i => i.reversed)
    .sort()
    .map(i => i.reversed)
    .map((i) => [i, connections[i]])
);

for (const conn of connectionsList) {
  connections[conn[0]].push(conn[1]);
  connections[conn[1]].push(conn[0]);
}

const connectionKeys = Object.keys(connections);

const pixelData: [number, number, number, number][] = [];

for (const a of connectionKeys) {
  for (const b of connectionKeys) {
    // const boldList = ["vcq,lxb", "rnx,ddj", "znk,mmr"];
    // const boldList = ["trh,ltn", "psj,fdb", "rmt,nqh"];
    // const isBold = boldList.includes(`${a},${b}`) || boldList.includes(`${b},${a}`);
    const isBoldA =
      "zsx,hvl,tpp,mcm,dzc,clr,dbg,zjj,nbk,xqx,cfm,tkr,htc,hll,xfb,lsl,trp,xbk,ztv,rgr,lbb,ltd,ghk,hnq,nrh,jvd,pdm,ppz,ksx,phl,gts,bdl,psp,qfx,brj,cnr,xlt,zjp,kqz,jhm,trh,nzd,jkc,bgb,xnz,gfr,jxg,btk,frz,pdg,mmp,gxc,sbm,jdv,hpx,rpj,jlz,fnz,ttl,jdf,lrn,cpk,dsz,vmh,znt,hlf,vgr,tjb,lzd,crl,czr,rxd,vkg,qnd,lcg,ccb,lkb,dch,nkk,vlk,ndh,qbt,kkt,gvl,vvp,pxj,gnf,zdk,xzx,xsb,hjr,lqr,ncg,bmt,zqc,cjk,cdc,ngl,gdh,ssm,dqr,fpp,xxp,gqk,dpm,dnr,gsm,vjd,nvp,xhf,fgh,vcr,qzn,vkd,qqt,rbb,rxk,znz,nqf,klr,ksd,msm,lfn,pkv,slz,pqd,kkl,nkh,gsx,pvb,hhd,gxr,cjg,pqk,bvc,hxj,kdf,nlb,jgb,nnd,hjx,scz,jbm,xhl,pvz,xtb,lpn,pql,ldf,qfv,plj,smq,cnd,gmb,btb,xqn,jkp,tjj,hhk,scq,xvs,tzp,mch,zxr,fdl,qnv,hcz,fnm,jrq,bmp,kbn,pkf,zcz,pmb,gkz,zdd,zbz,qln,dss,tql,cdf,ddc,ltz,xvx,dmn,bft,drf,lpm,cfv,bkh,ngz,dfv,jcm,glt,nfp,ppd,tll,zzx,slb,bsr,fhl,fzk,bts,xvb,qnx,ngb,vjm,grq,jpv,gnh,tmq,mln,qfr,vvg,nhc,bbl,mjb,fvh,zdl,rsj,klf,snf,nqt,vqr,gtj,pfr,sgr,kbx,mkf,chq,vvb,dbb,dqc,fbn,scb,xhv,tfs,hhr,xzk,jkk,mgr,zkn,qtp,lmh,gdj,lmd,zrx,mzl,hsv,srg,kqh,hfg,ldc,fhb,lgr,kzr,ggt,tcg,fjs,fxk,tjg,vml,mfz,prx,vrn,mmf,vks,mmg,gln,pjj,ffj,qrm,rzl,srv,thd,mbk,hbn,cbg,dbt,nmg,qxz,gft,pbx,lhc,nmt,jqv,hvn,bhx,xzg,bht,rbx,pvn,pcn,nzt,lcx,bnq,jcf,tbl,xmt,mlr,hpq,pdd,tzf,cmc,rnv,xcf,src,gcq,gbj,xgr,mqm,ztk,nbc,bcx,dsj,xgm,brm,ssd,ntx,jfz,zgp,bhp,tgj,mcf,jkj,ktg,mhj,ftz,qfc,dpz,xtr,gzv,xrz,kfl,sqz,fzn,lmn,hfx,xjq,xtq,zqz,qgb,cds,zrp,qdp,pls,zsn,knn,mrg,qnb,npf,rdb,fsd,lvr,gcl,lzf,vph,dpr,mrt,rjn,hxh,xqp,zvr,prp,qlr,zml,hgk,fgf,gkq,bqx,lmk,hbg,skt,jzp,dbz,bzj,qnm,chj,qmz,ckf,vbr,bqs,kds,qbx,lvc,clh,jjv,lnm,lxd,cfg,zhr,stj,zks,mzj,pfq,jmn,xsv,bjk,bfc,sss,rpv,lxm,fjv,ptx,bmr,bkt,qzr,bxj,lqd,fqz,nft,gjl,pqf,zkj,cjv,xdb,hbz,rdd,lzc,pkx,gpt,bhf,plb,zgx,tfc,gzg,pmp,kqg,gsb,fbf,gmk,qxr,zvg,rbj,pvg,vtv,tjc,rpn,xtd,qzf,bhn,gvf,tgg,mnq,rlx,qgk,xhh,jdz,nlf,hcc,gqd,lkk,qcr,pjp,zsb,dnj,ngn,lhj,qfh,bfg,mvv,qmr,pns,xnh,knp,jdq,ftj,vsz,znx,hlp,jgp,bpp,blk,nzp,dlk,qns,qng,zrt,vrg,mcs,djb,vtm,khs,xpr,pkz,xbx,vht,dvq,jgh,xlk,txx,ttv,gjz,nbn,mrn,fgd,xvc,sjc,tnv,bxz,xbt,fql,bjg,dpv,tst,zqj,lcp,mzr,nrb,mls,pfz,nbq,qnc,mtf,ssc,lsn,cxj,xqk,dds,knx,jsf,gtx,scn,rbr,sdf,pbj,gzl,zzf,dtt,mtb,ftk,fjn,ctz,bfx,pzh,sqj,hjd,vhf,zbn,ltb,psh,bzm,pxp,rml,tqv,vnc,vpv,ffk,dbk,dtd,ppj,cgm,jdj,jhz,pgt,gpv,xsr,trx,cqm,dvf,kcp,gnx,bnl,vhv,ffm,fjr,ggx,smr,qvp,dgl,bck,pmr,rfj,hzz,xfr,grc,pgx,dpg,qdt,xzp,rhb,svz,vbn,rqj,mtv,bjj,ggp,pnj,shc,xrl,jks,ktx,cbn,mld,vdc,kqs,jsp,ghf,dsr,vfn,ktt,qdc,rfz,mzq,shn,mnm,jdd,sgj,kff,zlr,fsf,xhz,gkm,mvx,btf,llx,ckv,qdq,nmq,slg,xkv,bgd,cfz,vcv,ndg,rvk,hvz,czp,bfb,sdt,dbh,pnr,pjc,mzp,smn,sdc,dvx,djc,ffl,nbb,phv,gxn,qhm,nxl,qjf,ksm,mgd,czt,vzc,rmt,cdz,xtf,kch,lcb,cvl,gvk,tvz,thq,ggg,clz,lts,vqn,sps,lbf,nsj,kpl,dqs,nbt,kht,qgs,bgn,bmd,hrp,zcd,mqq,jrm,gxb,vck,jsl,shg,jxd,zqx,csl,sgb,drs,kbm,ldn,sjb,lmt,xqh,skv,gcr,vnh,hdh,bpd,fjf,nkl,vmz,lqp,csv,ftr,rfg,grv,bqp,dcs,bpx,rjr,hvq,rsd,fsz,gps,qpc,bvx,xdc,rpq,sft,xrn,jzv,zmg,rdc,rkg,tbt,pqq,dmp,vtk,zqs,xvz,gcf,kzl,hdr,lvv,psj,nxj,mfn,qkv,cst,bns,fhn,czx,ckz,llt,lht,nvj,gph,qqh,nzc,lld,hsb,gfp,jnm,zfv,pst,qcq,grn,jvx,ntt,lzg,tvc,kgv,jcz,ldh,bcb,ctc".includes(
        a
      );
    const isBoldB =
      "zsx,hvl,tpp,mcm,dzc,clr,dbg,zjj,nbk,xqx,cfm,tkr,htc,hll,xfb,lsl,trp,xbk,ztv,rgr,lbb,ltd,ghk,hnq,nrh,jvd,pdm,ppz,ksx,phl,gts,bdl,psp,qfx,brj,cnr,xlt,zjp,kqz,jhm,trh,nzd,jkc,bgb,xnz,gfr,jxg,btk,frz,pdg,mmp,gxc,sbm,jdv,hpx,rpj,jlz,fnz,ttl,jdf,lrn,cpk,dsz,vmh,znt,hlf,vgr,tjb,lzd,crl,czr,rxd,vkg,qnd,lcg,ccb,lkb,dch,nkk,vlk,ndh,qbt,kkt,gvl,vvp,pxj,gnf,zdk,xzx,xsb,hjr,lqr,ncg,bmt,zqc,cjk,cdc,ngl,gdh,ssm,dqr,fpp,xxp,gqk,dpm,dnr,gsm,vjd,nvp,xhf,fgh,vcr,qzn,vkd,qqt,rbb,rxk,znz,nqf,klr,ksd,msm,lfn,pkv,slz,pqd,kkl,nkh,gsx,pvb,hhd,gxr,cjg,pqk,bvc,hxj,kdf,nlb,jgb,nnd,hjx,scz,jbm,xhl,pvz,xtb,lpn,pql,ldf,qfv,plj,smq,cnd,gmb,btb,xqn,jkp,tjj,hhk,scq,xvs,tzp,mch,zxr,fdl,qnv,hcz,fnm,jrq,bmp,kbn,pkf,zcz,pmb,gkz,zdd,zbz,qln,dss,tql,cdf,ddc,ltz,xvx,dmn,bft,drf,lpm,cfv,bkh,ngz,dfv,jcm,glt,nfp,ppd,tll,zzx,slb,bsr,fhl,fzk,bts,xvb,qnx,ngb,vjm,grq,jpv,gnh,tmq,mln,qfr,vvg,nhc,bbl,mjb,fvh,zdl,rsj,klf,snf,nqt,vqr,gtj,pfr,sgr,kbx,mkf,chq,vvb,dbb,dqc,fbn,scb,xhv,tfs,hhr,xzk,jkk,mgr,zkn,qtp,lmh,gdj,lmd,zrx,mzl,hsv,srg,kqh,hfg,ldc,fhb,lgr,kzr,ggt,tcg,fjs,fxk,tjg,vml,mfz,prx,vrn,mmf,vks,mmg,gln,pjj,ffj,qrm,rzl,srv,thd,mbk,hbn,cbg,dbt,nmg,qxz,gft,pbx,lhc,nmt,jqv,hvn,bhx,xzg,bht,rbx,pvn,pcn,nzt,lcx,bnq,jcf,tbl,xmt,mlr,hpq,pdd,tzf,cmc,rnv,xcf,src,gcq,gbj,xgr,mqm,ztk,nbc,bcx,dsj,xgm,brm,ssd,ntx,jfz,zgp,bhp,tgj,mcf,jkj,ktg,mhj,ftz,qfc,dpz,xtr,gzv,xrz,kfl,sqz,fzn,lmn,hfx,xjq,xtq,zqz,qgb,cds,zrp,qdp,pls,zsn,knn,mrg,qnb,npf,rdb,fsd,lvr,gcl,lzf,vph,dpr,mrt,rjn,hxh,xqp,zvr,prp,qlr,zml,hgk,fgf,gkq,bqx,lmk,hbg,skt,jzp,dbz,bzj,qnm,chj,qmz,ckf,vbr,bqs,kds,qbx,lvc,clh,jjv,lnm,lxd,cfg,zhr,stj,zks,mzj,pfq,jmn,xsv,bjk,bfc,sss,rpv,lxm,fjv,ptx,bmr,bkt,qzr,bxj,lqd,fqz,nft,gjl,pqf,zkj,cjv,xdb,hbz,rdd,lzc,pkx,gpt,bhf,plb,zgx,tfc,gzg,pmp,kqg,gsb,fbf,gmk,qxr,zvg,rbj,pvg,vtv,tjc,rpn,xtd,qzf,bhn,gvf,tgg,mnq,rlx,qgk,xhh,jdz,nlf,hcc,gqd,lkk,qcr,pjp,zsb,dnj,ngn,lhj,qfh,bfg,mvv,qmr,pns,xnh,knp,jdq,ftj,vsz,znx,hlp,jgp,bpp,blk,nzp,dlk,qns,qng,zrt,vrg,mcs,djb,vtm,khs,xpr,pkz,xbx,vht,dvq,jgh,xlk,txx,ttv,gjz,nbn,mrn,fgd,xvc,sjc,tnv,bxz,xbt,fql,bjg,dpv,tst,zqj,lcp,mzr,nrb,mls,pfz,nbq,qnc,mtf,ssc,lsn,cxj,xqk,dds,knx,jsf,gtx,scn,rbr,sdf,pbj,gzl,zzf,dtt,mtb,ftk,fjn,ctz,bfx,pzh,sqj,hjd,vhf,zbn,ltb,psh,bzm,pxp,rml,tqv,vnc,vpv,ffk,dbk,dtd,ppj,cgm,jdj,jhz,pgt,gpv,xsr,trx,cqm,dvf,kcp,gnx,bnl,vhv,ffm,fjr,ggx,smr,qvp,dgl,bck,pmr,rfj,hzz,xfr,grc,pgx,dpg,qdt,xzp,rhb,svz,vbn,rqj,mtv,bjj,ggp,pnj,shc,xrl,jks,ktx,cbn,mld,vdc,kqs,jsp,ghf,dsr,vfn,ktt,qdc,rfz,mzq,shn,mnm,jdd,sgj,kff,zlr,fsf,xhz,gkm,mvx,btf,llx,ckv,qdq,nmq,slg,xkv,bgd,cfz,vcv,ndg,rvk,hvz,czp,bfb,sdt,dbh,pnr,pjc,mzp,smn,sdc,dvx,djc,ffl,nbb,phv,gxn,qhm,nxl,qjf,ksm,mgd,czt,vzc,rmt,cdz,xtf,kch,lcb,cvl,gvk,tvz,thq,ggg,clz,lts,vqn,sps,lbf,nsj,kpl,dqs,nbt,kht,qgs,bgn,bmd,hrp,zcd,mqq,jrm,gxb,vck,jsl,shg,jxd,zqx,csl,sgb,drs,kbm,ldn,sjb,lmt,xqh,skv,gcr,vnh,hdh,bpd,fjf,nkl,vmz,lqp,csv,ftr,rfg,grv,bqp,dcs,bpx,rjr,hvq,rsd,fsz,gps,qpc,bvx,xdc,rpq,sft,xrn,jzv,zmg,rdc,rkg,tbt,pqq,dmp,vtk,zqs,xvz,gcf,kzl,hdr,lvv,psj,nxj,mfn,qkv,cst,bns,fhn,czx,ckz,llt,lht,nvj,gph,qqh,nzc,lld,hsb,gfp,jnm,zfv,pst,qcq,grn,jvx,ntt,lzg,tvc,kgv,jcz,ldh,bcb,ctc".includes(
        b
      );
    // if (isBold) console.log("BOLD", a, b);
    if (connections[a].includes(b)) {
      pixelData.push([isBoldA ? 255 : 0, isBoldB ? 255 : 0, 255, 255]);
      // } else {
      //   pixelData.push([255, 0, 0, 255]);
      // pixelData.push([0, 0, 100, 255]);
      // pixelData.push([255, 255, 255, 255]);
      // }
    } else {
      pixelData.push([0, 0, 0, 255]);
    }
  }
}

const png = new PNG({
  width: connectionKeys.length,
  height: connectionKeys.length,
  filterType: -1,
});

for (let y = 0; y < png.height; y++) {
  for (let x = 0; x < png.width; x++) {
    const idx = (png.width * y + x) << 2;

    // Assuming each pixel in pixelData is an array [R, G, B, A]
    const pixel = pixelData[png.width * y + x];

    png.data[idx] = pixel[0]; // Red
    png.data[idx + 1] = pixel[1]; // Green
    png.data[idx + 2] = pixel[2]; // Blue
    png.data[idx + 3] = pixel[3]; // Alpha
  }
}

png.pack().pipe(fs.createWriteStream("out.png"));

// if (ans === 0) {
//   throw new Error("Unable to find correct connections to remove.");
// }
//
// output(ans).forTest(54).forActual(538368);
