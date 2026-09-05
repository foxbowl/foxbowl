import imgLogoFooter from "figma:asset/88e70dffd1185c6204f153c06c5c609ce26d9ffa.png";
import imgSection7 from "figma:asset/12be3a828e728947aead52c9bea2b11d28d965d1.png";
import imgAboutBgRemovebgPreview1 from "figma:asset/427bb364a0bdc3d539b25fc2765cd3b17918564a.png";
import imgSection6 from "figma:asset/fadc5dc4013956e6b6132731abde4830514f0fc1.png";
import imgImage4 from "figma:asset/bdd791807c4b389b7d69339c8ca524badda133c2.png";
import imgImage3 from "figma:asset/235fe0f4d33a99a1c3b19578f44a09d4ea9a4ba2.png";
import imgImage2 from "figma:asset/6acdc89d2137c44691c3c9a1072bc89aba1bfc97.png";
import imgContainer8 from "figma:asset/8f189f1d3fd69b306ee76531e38b71ea429cc272.png";
import imgSection3 from "figma:asset/9f65f18c5445f6f0d23481b8e6e4a499481fff76.png";
import imgRectangle1 from "figma:asset/ab9aedc97fefdb693047f9096ed349d6d75d008d.png";
import imgImage1 from "figma:asset/c76c0f34c6cef4e0738b117668eecc87c5054001.png";
import imgSection1 from "figma:asset/267dbfa9f78e84cd091f8e10c452ab28f66f52cc.png";
import imgLogoNav from "figma:asset/11c8490849972ab430944aaec78275952ec2ee7b.png";

function LogoColumn() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0" data-name="LogoColumn">
      <div className="relative shrink-0 size-[96px]" data-name="Logo(Footer)">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLogoFooter} />
      </div>
      <div className="font-['Golos_Text:Regular',sans-serif] font-normal leading-none relative shrink-0 text-[#837a76] text-[16px] whitespace-nowrap">
        <p className="mb-0">© 2026 FoxBowl, Inc.</p>
        <p>All rights reserved.</p>
      </div>
    </div>
  );
}

function LinkColumn() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-h-px min-w-px relative" data-name="LinkColumn 1">
      <p className="font-['Golos_Text:SemiBold',sans-serif] font-semibold relative shrink-0 text-[15px]">Quick Links</p>
      <p className="font-['Golos_Text:Regular',sans-serif] font-normal relative shrink-0 text-[16px]">Home</p>
      <p className="font-['Golos_Text:Regular',sans-serif] font-normal relative shrink-0 text-[16px]">About</p>
      <p className="font-['Golos_Text:Regular',sans-serif] font-normal relative shrink-0 text-[16px]">Menu</p>
      <p className="font-['Golos_Text:Regular',sans-serif] font-normal relative shrink-0 text-[16px]">Contact</p>
    </div>
  );
}

function LinkColumn1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-h-px min-w-px relative" data-name="LinkColumn 2">
      <p className="font-['Golos_Text:SemiBold',sans-serif] font-semibold relative shrink-0 text-[15px]">Explore More</p>
      <p className="font-['Golos_Text:Regular',sans-serif] font-normal relative shrink-0 text-[16px]">Catering</p>
      <p className="font-['Golos_Text:Regular',sans-serif] font-normal relative shrink-0 text-[16px]">Events</p>
      <p className="font-['Golos_Text:Regular',sans-serif] font-normal relative shrink-0 text-[16px]">Recipes</p>
      <p className="font-['Golos_Text:Regular',sans-serif] font-normal relative shrink-0 text-[16px]">Blog</p>
    </div>
  );
}

function LinkColumn2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-h-px min-w-px relative" data-name="LinkColumn 3">
      <p className="font-['Golos_Text:SemiBold',sans-serif] font-semibold relative shrink-0 text-[15px]">Stay Connected</p>
      <p className="font-['Golos_Text:Regular',sans-serif] font-normal relative shrink-0 text-[16px]">Facebook</p>
      <p className="font-['Golos_Text:Regular',sans-serif] font-normal relative shrink-0 text-[16px]">Instagram</p>
      <p className="font-['Golos_Text:Regular',sans-serif] font-normal relative shrink-0 text-[16px]">Twitter</p>
      <p className="font-['Golos_Text:Regular',sans-serif] font-normal relative shrink-0 text-[16px]">LinkedIn</p>
    </div>
  );
}

function ColumnGroup() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[30px] items-center leading-none min-h-px min-w-px relative text-[#837a76]" data-name="ColumnGroup">
      <LinkColumn />
      <LinkColumn1 />
      <LinkColumn2 />
    </div>
  );
}

function Footer() {
  return (
    <div className="absolute bg-[#fef2e1] content-stretch flex gap-[100px] items-start justify-center left-0 pb-[80px] pt-[120px] px-[100px] right-0 top-[5410px]" data-name="Footer">
      <LogoColumn />
      <ColumnGroup />
    </div>
  );
}

function Button7() {
  return (
    <div className="absolute bg-[#fef0db] h-[55px] left-0 rounded-[55px] top-[315px] w-[161px]" data-name="Button 8">
      <p className="-translate-x-1/2 absolute font-['Golos_Text:SemiBold',sans-serif] font-semibold leading-[1.2] left-[80.5px] overflow-hidden text-[#776958] text-[19px] text-center text-ellipsis top-[13.5px]">{`Reserve `}</p>
    </div>
  );
}

function Container11() {
  return (
    <div className="absolute h-[370px] left-[143px] top-[249px] w-[486px]" data-name="Container 20">
      <Button7 />
      <p className="absolute font-['Golos_Text:Medium',sans-serif] font-medium h-[78px] leading-[1.95] left-0 overflow-hidden text-[#f8dcbf] text-[20px] text-ellipsis top-[174px] w-[483px] whitespace-pre-wrap">Join us at FoxBowl for a truly memorable dining experience, where the flavors of the season and the warmth of our ambiance come together to create a culinary haven</p>
      <p className="absolute font-['Lexend:SemiBold',sans-serif] font-semibold h-[140px] leading-[1.014] left-0 overflow-hidden text-[#fdf6ec] text-[69px] text-ellipsis top-0 w-[486px] whitespace-nowrap">Dine with Us</p>
    </div>
  );
}

function Section6() {
  return (
    <div className="absolute h-[868px] left-0 overflow-clip top-[4542px] w-[1440px]" data-name="Section 7">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgSection7} />
      <div className="absolute h-[1311px] left-[-2px] top-[-176px] w-[1967px]" data-name="about_bg-removebg-preview 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover opacity-43 pointer-events-none size-full" src={imgAboutBgRemovebgPreview1} />
      </div>
      <Container11 />
    </div>
  );
}

function Button6() {
  return (
    <div className="absolute bg-[#dd6b26] h-[59px] left-0 rounded-[59px] top-[249px] w-[250px]" data-name="Button 7">
      <p className="-translate-x-1/2 absolute font-['Golos_Text:SemiBold',sans-serif] font-semibold h-[26px] leading-[1.2] left-[125px] overflow-hidden text-[#faddc7] text-[21px] text-center text-ellipsis top-[14px] w-[110px] whitespace-nowrap">Contact Us</p>
    </div>
  );
}

function Container10() {
  return (
    <div className="absolute h-[308px] left-[146px] top-[139.5px] w-[489px]" data-name="Container 18">
      <Button6 />
      <p className="absolute font-['Golos_Text:Medium',sans-serif] font-medium h-[95px] leading-[1.658] left-0 overflow-hidden text-[#685039] text-[19px] text-ellipsis top-[108px] w-[489px] whitespace-pre-wrap">{`Whether you're planning a corporate event, a family gathering, or a special celebration, FoxBowl's catering services can provide the perfect culinary solution`}</p>
      <p className="absolute font-['Lexend:SemiBold',sans-serif] font-semibold h-[74px] leading-[1.2] left-0 overflow-hidden text-[#4d2b1c] text-[61px] text-ellipsis top-0 w-[489px] whitespace-nowrap">Catering and Events</p>
    </div>
  );
}

function Section5() {
  return (
    <div className="absolute h-[587px] left-0 top-[3955px] w-[1440px]" data-name="Section 6">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgSection6} />
      <Container10 />
    </div>
  );
}

function Button5() {
  return (
    <div className="absolute bg-[#945634] border border-[#e5c6ac] border-solid h-[59px] left-[40px] rounded-[59px] top-[232px] w-[187px]" data-name="Button 6">
      <p className="-translate-x-1/2 absolute font-['Golos_Text:SemiBold',sans-serif] font-semibold h-[21px] leading-[1.2] left-1/2 overflow-hidden text-[#e5c6ac] text-[17px] text-center text-ellipsis top-[calc(50%-10.5px)] w-[105px] whitespace-nowrap">Try It Today</p>
    </div>
  );
}

function Container9() {
  return (
    <div className="absolute h-[291px] left-0 top-[156px] w-[265px]" data-name="Container 16">
      <Button5 />
      <p className="-translate-x-1/2 absolute font-['Golos_Text:Regular',sans-serif] font-normal leading-[1.786] left-[132.5px] overflow-hidden text-[#e9ccb6] text-[14px] text-center text-ellipsis top-[98px] w-[265px] whitespace-pre-wrap">{`At FoxBowl, we believe that eating well shouldn't mean sacrificing taste. That's why we offer a variety of nutritious and delicious menu items that cater to various dietary needs and preferences`}</p>
      <p className="-translate-x-1/2 absolute font-['Lexend:SemiBold',sans-serif] font-semibold h-[74px] leading-[1.48] left-[133px] overflow-hidden text-[#f3e3d4] text-[25px] text-center text-ellipsis top-0 w-[160px] whitespace-pre-wrap">Healthy Options</p>
    </div>
  );
}

function ImageTextBlock() {
  return (
    <div className="absolute h-[447px] left-[769px] top-0 w-[265px]" data-name="ImageTextBlock">
      <Container9 />
      <div className="absolute left-[67px] size-[134px] top-0" data-name="Image 4">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage4} />
      </div>
    </div>
  );
}

function Button4() {
  return (
    <div className="bg-[#945634] h-[49px] relative rounded-[59px] shrink-0 w-[190px]" data-name="Button 5">
      <div aria-hidden="true" className="absolute border border-[#e2c8b3] border-solid inset-0 pointer-events-none rounded-[59px]" />
      <p className="-translate-x-1/2 absolute font-['Golos_Text:SemiBold',sans-serif] font-semibold leading-[1.2] left-[95px] text-[#e2c8b3] text-[16px] text-center top-[15px]">Indulge Now</p>
    </div>
  );
}

function Container8() {
  return (
    <div className="h-[291px] relative shrink-0 w-full" data-name="Container 15">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[29px] items-center px-[10px] relative size-full">
          <p className="font-['Golos_Text:SemiBold',sans-serif] font-semibold h-[63px] leading-[1.542] relative shrink-0 text-[#f0decd] text-[24px] text-center w-[208px] whitespace-pre-wrap">Flavors of the Season</p>
          <p className="font-['Golos_Text:Regular',sans-serif] font-normal leading-[1.667] relative shrink-0 text-[#e8ccb7] text-[15px] text-center w-[265px] whitespace-pre-wrap">Discover the vibrant flavors of the season at FoxBowl, where our team of passionate chefs expertly combines the finest ingredients to create dishes that celebrate the bounty of nature</p>
          <Button4 />
        </div>
      </div>
    </div>
  );
}

function ImageItem() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[23px] h-[446px] items-center left-[387.54px] top-px w-[252.5px]" data-name="ImageItem">
      <div className="h-[132px] relative shrink-0 w-full" data-name="Image 3">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage3} />
      </div>
      <Container8 />
    </div>
  );
}

function Button3() {
  return (
    <div className="bg-[#945634] content-stretch flex items-center justify-center px-[46px] py-[15px] relative rounded-[59px] shrink-0" data-name="Button 4">
      <div aria-hidden="true" className="absolute border border-[#e2c8b3] border-solid inset-0 pointer-events-none rounded-[59px]" />
      <p className="font-['Golos_Text:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[#e2c8b3] text-[16px] text-center">Book a Table</p>
    </div>
  );
}

function Container7() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container 14">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[29px] items-center px-[10px] relative w-full">
          <p className="font-['Golos_Text:SemiBold',sans-serif] font-semibold h-[68px] leading-[1.542] relative shrink-0 text-[#f0decd] text-[24px] text-center w-[213px] whitespace-pre-wrap">Illuminating Ambiance</p>
          <p className="font-['Golos_Text:Regular',sans-serif] font-normal leading-[1.667] min-w-full relative shrink-0 text-[#e8ccb7] text-[15px] text-center w-[min-content] whitespace-pre-wrap">Step into the warm glow of FoxBowl, where our carefully curated lighting and elegant decor create a cozy and inviting atmosphere that sets the stage for an unforgettable dining experience</p>
          <Button3 />
        </div>
      </div>
    </div>
  );
}

function ImageItem1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[23px] h-[446px] items-center left-0 top-px w-[252.5px]" data-name="ImageItem">
      <div className="h-[132px] relative shrink-0 w-full" data-name="Image 2">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage2} />
      </div>
      <Container7 />
    </div>
  );
}

function Container6() {
  return (
    <div className="-translate-x-1/2 absolute h-[448px] left-1/2 top-[343px] w-[1034px]" data-name="Container 13">
      <ImageTextBlock />
      <ImageItem />
      <ImageItem1 />
    </div>
  );
}

function Container5() {
  return (
    <div className="absolute h-[133px] leading-[1.2] left-[3px] text-center text-ellipsis top-[126px] w-[1437px] whitespace-nowrap" data-name="Container 12">
      <p className="-translate-x-1/2 absolute font-['Golos_Text:Regular',sans-serif] font-normal h-[21px] left-[718.5px] overflow-hidden text-[#f1d9c3] text-[17px] top-[103px] w-[1293.3px]">Explore Our Selections</p>
      <p className="-translate-x-1/2 absolute font-['Lexend:SemiBold',sans-serif] font-semibold h-[99px] left-[718.5px] overflow-hidden text-[#fcf5e8] text-[82px] top-0 w-[1293.3px]">Customer Favorites</p>
    </div>
  );
}

function Section4() {
  return (
    <div className="absolute bg-[#945634] h-[925px] left-0 top-[3030px] w-[1440px]" data-name="Section 5">
      <Container6 />
      <Container5 />
    </div>
  );
}

function Button2() {
  return (
    <div className="absolute bg-[#eb6b1d] h-[58px] left-0 rounded-[58px] top-[391px] w-[238px]" data-name="Button 3">
      <p className="-translate-x-1/2 absolute font-['Golos_Text:SemiBold',sans-serif] font-semibold h-[24px] leading-[1.2] left-[119px] overflow-hidden text-[#ffe4ce] text-[20px] text-center text-ellipsis top-[13px] w-[158px] whitespace-nowrap">Learn More</p>
    </div>
  );
}

function Container4() {
  return (
    <div className="absolute h-[449px] left-[810px] top-[158px] w-[496px]" data-name="Container 9">
      <Button2 />
      <p className="absolute font-['Golos_Text:Medium',sans-serif] font-medium h-[184px] leading-[1.75] left-0 overflow-hidden text-[#a19384] text-[21px] text-ellipsis top-[153px] w-[496px] whitespace-pre-wrap">From our signature makhana-based bowls to our selection of seasonal specialties, we take pride in crafting each dish with the utmost care and attention to detail. Our team of skilled chefs constantly innovates to bring you the best of what nature has to offer</p>
      <p className="absolute font-['Lexend:SemiBold',sans-serif] font-semibold leading-[1.227] left-0 overflow-hidden text-[#664d3a] text-[44px] text-ellipsis top-0 w-[543px] whitespace-pre-wrap">Seasonal Specialties at FoxBowl</p>
    </div>
  );
}

function Container3() {
  return (
    <div className="absolute h-[765px] left-0 rounded-[6px] top-0 w-[1440px]" data-name="Container 8">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[6px] size-full" src={imgContainer8} />
      <Container4 />
    </div>
  );
}

function Section3() {
  return (
    <div className="absolute bg-[#fbf2e7] h-[765px] left-0 top-[2265px] w-[1440px]" data-name="Section 4">
      <Container3 />
    </div>
  );
}

function Container2() {
  return (
    <div className="absolute h-[92px] left-[463px] top-[122px] w-[508px]" data-name="Container 6">
      <p className="-translate-x-1/2 absolute font-['Lexend:SemiBold',sans-serif] font-semibold leading-[1.2] left-[254.5px] overflow-hidden text-[#a4481b] text-[95px] text-center text-ellipsis top-0">Our Products</p>
    </div>
  );
}

function Section2() {
  return (
    <div className="absolute h-[777px] left-0 top-[1488px] w-[1440px]" data-name="Section 3">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgSection3} />
      <Container2 />
      <div className="absolute bg-[#ebcfbb] h-[86px] left-[174px] top-[28px] w-[1090px]" />
    </div>
  );
}

function Button1() {
  return (
    <div className="absolute bg-[#fff6e2] h-[58px] left-0 top-[329px] w-[195px]" data-name="Button 2">
      <p className="-translate-x-1/2 absolute font-['Golos_Text:SemiBold',sans-serif] font-semibold h-[20px] leading-[1.2] left-[97.5px] overflow-hidden text-[#817360] text-[16px] text-center text-ellipsis top-[15px] w-[125px] whitespace-nowrap">Order Now</p>
    </div>
  );
}

function Container1() {
  return (
    <div className="absolute h-[387px] left-[153px] top-[173.5px] w-[516px]" data-name="Container 4">
      <Button1 />
      <p className="absolute font-['Golos_Text:Medium',sans-serif] font-medium h-[184px] leading-[2.042] left-0 overflow-hidden text-[#c1aa8f] text-[18px] text-ellipsis top-[110px] w-[516px] whitespace-pre-wrap">FoxBowl is a premium food and drink company that prides itself on using only the freshest, high-quality ingredients to create a wide variety of delectable dishes and beverages. Our mission is to provide our customers with a truly exceptional dining experience that nourishes both the body and the soul</p>
      <p className="absolute font-['Lexend:SemiBold',sans-serif] font-semibold leading-[1.2] left-0 overflow-hidden text-[#fffdf5] text-[69px] text-ellipsis top-0">About FoxBowl</p>
    </div>
  );
}

function Section1() {
  return (
    <div className="absolute bg-[#4e321e] h-[734px] left-0 top-[754px] w-[1440px]" data-name="Section 2">
      <div className="absolute bg-size-[980.0000190734863px_980.0000190734863px] bg-top-left h-[734px] left-0 opacity-10 top-0 w-[1440px]" style={{ backgroundImage: `url('${imgRectangle1}')` }} />
      <div className="absolute h-[523px] left-[731px] top-[105.5px] w-[651px]" data-name="Image 1">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage1} />
      </div>
      <Container1 />
    </div>
  );
}

function Button() {
  return (
    <div className="absolute bg-[#df6f29] h-[56px] left-[159px] top-[364px] w-[220px]" data-name="Button 1">
      <p className="-translate-x-1/2 absolute font-['Golos_Text:SemiBold',sans-serif] font-semibold h-[18px] leading-[1.2] left-[110px] overflow-hidden text-[#f7c59b] text-[15px] text-center text-ellipsis top-[15.5px] w-[152px] whitespace-nowrap">Explore Our Menu</p>
    </div>
  );
}

function Container() {
  return (
    <div className="absolute h-[420px] left-[453px] top-[167px] w-[532px]" data-name="Container 2">
      <Button />
      <p className="-translate-x-1/2 absolute font-['Golos_Text:Medium',sans-serif] font-medium h-[107px] leading-[1.69] left-[263px] overflow-hidden text-[#8c8379] text-[21px] text-center text-ellipsis top-[211px] w-[506px] whitespace-pre-wrap">Discover the finest selection of healthy and flavorful food options at FoxBowl, where we combine the best ingredients to create a culinary experience that will delight your senses</p>
      <p className="-translate-x-1/2 absolute font-['Lexend:SemiBold',sans-serif] font-semibold leading-[1.2] left-[266.5px] overflow-hidden text-[#462d1d] text-[96px] text-center text-ellipsis top-[49px] w-[1705px] whitespace-nowrap">Delicious Meals Await</p>
      <p className="-translate-x-1/2 absolute font-['Lexend:SemiBold',sans-serif] font-semibold h-[44px] leading-[1.2] left-[266px] overflow-hidden text-[#dc8958] text-[36px] text-center text-ellipsis top-0 w-[532px] whitespace-nowrap">Welcome to FoxBowl</p>
    </div>
  );
}

function Section() {
  return (
    <div className="absolute h-[754px] left-0 top-0 w-[1440px]" data-name="Section 1">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-full left-[-0.39%] max-w-none top-0 w-[100.79%]" src={imgSection1} />
      </div>
      <Container />
    </div>
  );
}

function LogoItem() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="LogoItem">
      <div className="h-[48px] relative shrink-0 w-[57px]" data-name="Logo(Nav)">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgLogoNav} />
      </div>
    </div>
  );
}

function NavButton() {
  return (
    <div className="bg-[#fbf2e5] content-stretch flex h-[40px] items-center justify-center px-[20px] relative rounded-[10px] shrink-0" data-name="NavButton">
      <p className="font-['Golos_Text:SemiBold',sans-serif] font-semibold leading-none relative shrink-0 text-[#4e2f1b] text-[16px] text-center">Order</p>
    </div>
  );
}

function ItemGroup() {
  return (
    <div className="content-stretch flex gap-[30px] items-center justify-end relative shrink-0" data-name="ItemGroup">
      <p className="font-['Golos_Text:Regular',sans-serif] font-normal leading-none relative shrink-0 text-[16px] text-white">Home</p>
      <p className="font-['Golos_Text:Regular',sans-serif] font-normal leading-none relative shrink-0 text-[16px] text-white">About</p>
      <p className="font-['Golos_Text:Regular',sans-serif] font-normal leading-none relative shrink-0 text-[16px] text-white">Menu</p>
      <p className="font-['Golos_Text:Regular',sans-serif] font-normal leading-none relative shrink-0 text-[16px] text-white">Contact</p>
      <NavButton />
    </div>
  );
}

function Nav() {
  return (
    <div className="absolute bg-[#4e2f1b] content-stretch flex h-[70px] items-center justify-between left-0 px-[100px] right-0 top-0" data-name="Nav">
      <LogoItem />
      <ItemGroup />
    </div>
  );
}

export default function DoraAiPremiumFoxBowlFoodWebsiteUsiDesktop() {
  return (
    <div className="bg-white relative size-full" data-name="Dora AI - Premium FoxBowl food website usi... - Desktop">
      <Footer />
      <Section6 />
      <Section5 />
      <Section4 />
      <Section3 />
      <Section2 />
      <Section1 />
      <Section />
      <Nav />
    </div>
  );
}