import { GoogleGenAI } from "@google/genai";
import { Ticket } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const GeminiService = {
  /**
   * Analyze the issue description and suggest potential faults and parts.
   */
  diagnoseIssue: async (device: string, description: string): Promise<string> => {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Bạn là một kỹ thuật viên sửa chữa điện tử cao cấp.
        Thiết bị: ${device}
        Vấn đề: ${description}
        
        Vui lòng cung cấp một đánh giá chẩn đoán ngắn gọn (gạch đầu dòng) và gợi ý 3 linh kiện có thể cần thay thế. Trả lời bằng tiếng Việt.`,
      });
      return response.text || "Không thể tạo chẩn đoán.";
    } catch (error) {
      console.error("Gemini Diagnosis Error:", error);
      return "Dịch vụ AI không khả dụng. Vui lòng chẩn đoán thủ công.";
    }
  },

  /**
   * Draft a customer notification based on ticket status.
   */
  draftNotification: async (ticket: Ticket): Promise<string> => {
    try {
      const isWarranty = ticket.warrantyStatus === 'Active';
      const costMessage = isWarranty ? "Sửa chữa này được bảo hành miễn phí." : `Tổng chi phí là $${ticket.totalCost}.`;
      
      const prompt = `Viết một tin nhắn SMS/Email lịch sự gửi khách hàng bằng tiếng Việt cho:
      Khách hàng: ${ticket.customerName}
      Thiết bị: ${ticket.deviceModel}
      Trạng thái: ${ticket.status}
      Ngữ cảnh: ${costMessage}
      
      Thông báo cho họ biết thiết bị đã sẵn sàng để lấy hoặc đang chờ linh kiện (tùy theo trạng thái). Giữ giọng văn chuyên nghiệp nhưng thân thiện. Tối đa 50 từ.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });
      return response.text || "Không thể tạo tin nhắn.";
    } catch (error) {
        console.error("Gemini Notification Error:", error);
        return "Lỗi khi tạo thông báo.";
    }
  }
};