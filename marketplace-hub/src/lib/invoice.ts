import { jsPDF } from 'jspdf';
import { OrderItem } from '@/hooks/useOrders';

interface OrderData {
  id: string;
  total_amount: number;
  created_at: string;
  items: OrderItem[];
}

export const generateInvoicePDF = (order: OrderData) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  
  // Colors
  const primaryColor = [67, 56, 202]; // Primary blue
  const textColor = [31, 41, 55]; // Dark gray
  const mutedColor = [107, 114, 128]; // Muted gray
  
  // Header
  doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.rect(0, 0, pageWidth, 45, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(28);
  doc.setFont('helvetica', 'bold');
  doc.text('INVOICE', 20, 28);
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Order #${order.id.slice(0, 8).toUpperCase()}`, 20, 38);
  
  // Date on right side
  const date = new Date(order.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  doc.text(date, pageWidth - 20, 28, { align: 'right' });
  
  // Company Info
  doc.setTextColor(textColor[0], textColor[1], textColor[2]);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('MarketPlace', 20, 60);
  
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(mutedColor[0], mutedColor[1], mutedColor[2]);
  doc.text('Multi-Vendor E-Commerce Platform', 20, 67);
  doc.text('support@marketplace.com', 20, 74);
  
  // Items Table Header
  const tableTop = 95;
  doc.setFillColor(245, 245, 245);
  doc.rect(20, tableTop - 8, pageWidth - 40, 12, 'F');
  
  doc.setTextColor(textColor[0], textColor[1], textColor[2]);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.text('ITEM', 25, tableTop);
  doc.text('QTY', 120, tableTop);
  doc.text('PRICE', 145, tableTop);
  doc.text('TOTAL', pageWidth - 25, tableTop, { align: 'right' });
  
  // Items
  let yPos = tableTop + 15;
  doc.setFont('helvetica', 'normal');
  
  order.items.forEach((item) => {
    const itemTotal = item.unit_price * item.quantity;
    
    doc.setTextColor(textColor[0], textColor[1], textColor[2]);
    doc.text(item.product_name.substring(0, 35), 25, yPos);
    doc.text(String(item.quantity), 120, yPos);
    doc.text(`$${item.unit_price.toFixed(2)}`, 145, yPos);
    doc.text(`$${itemTotal.toFixed(2)}`, pageWidth - 25, yPos, { align: 'right' });
    
    yPos += 12;
  });
  
  // Separator line
  yPos += 5;
  doc.setDrawColor(200, 200, 200);
  doc.line(20, yPos, pageWidth - 20, yPos);
  
  // Total
  yPos += 15;
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text('Total:', 130, yPos);
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.setFontSize(14);
  doc.text(`$${order.total_amount.toFixed(2)}`, pageWidth - 25, yPos, { align: 'right' });
  
  // Footer
  const footerY = doc.internal.pageSize.getHeight() - 30;
  doc.setDrawColor(200, 200, 200);
  doc.line(20, footerY, pageWidth - 20, footerY);
  
  doc.setTextColor(mutedColor[0], mutedColor[1], mutedColor[2]);
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.text('Thank you for your purchase!', pageWidth / 2, footerY + 10, { align: 'center' });
  doc.text('This is a computer-generated invoice. No signature required.', pageWidth / 2, footerY + 16, { align: 'center' });
  
  // Download
  doc.save(`invoice-${order.id.slice(0, 8)}.pdf`);
};
