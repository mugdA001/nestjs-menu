import { Injectable } from '@nestjs/common';

@Injectable()
export class MenuService {
  // ฐานข้อมูลเมนูโปรดหน้ามอ
  private menus = [
    { name: 'กะเพราหมูกรอบไข่ดาวไม่สุก', shop: 'ร้านป้าแดงตามสั่ง', price: 60 },
    { name: 'มาม่าผัดขี้เมาไก่', shop: 'ร้านป้าแดงตามสั่ง', price: 55 },
    { name: 'ข้าวผัดหมู', shop: 'ครัวหน้ามอ', price: 65 },
    { name: 'สุกี้แห้งหมู', shop: 'ร้านเจ๊เล็ก', price: 50 },
    { name: 'ข้าวหมูทอดกระเทียม', shop: 'ร้านลุงหนวด', price: 50 },
  ];

  // 1. ดูรายการเมนูทั้งหมด (เรียงร้านเดียวกันให้อยู่ติดกันอัตโนมัติ)
  findAll() {
    const sortedMenus = [...this.menus].sort((a, b) =>
      a.shop.localeCompare(b.shop, 'th'),
    );

    return sortedMenus
      .map(
        (item, index) =>
          `${index + 1}. เมนู: ${item.name} | ร้าน: ${item.shop} | ราคา: ${item.price} บาท`,
      )
      .join('<br>');
  }

  // 2. สุ่มเมนูอาหาร 1 อย่าง
  getRandomMenu() {
    const randomIndex = Math.floor(Math.random() * this.menus.length);
    const selected = this.menus[randomIndex];

    return `เมนู: ${selected.name}<br>ร้าน: ${selected.shop}<br>ราคา: ${selected.price} บาท`;
  }
}