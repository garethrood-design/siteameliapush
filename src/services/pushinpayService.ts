interface CreatePixPaymentRequest {
  amount: number;
  productName: string;
  customerEmail?: string;
}

interface CreatePixPaymentResponse {
  success: boolean;
  pixCode?: string;
  transactionId?: string;
  qrCode?: string;
  error?: string;
}

interface CheckPaymentStatusResponse {
  success: boolean;
  status: 'pending' | 'paid' | 'expired';
  redirectUrl?: string;
  error?: string;
}

const PUSHINPAY_API_URL = import.meta.env.VITE_PUSHINPAY_API_URL || '';
const PUSHINPAY_API_TOKEN = import.meta.env.VITE_PUSHINPAY_API_TOKEN || '';

export const pushinpayService = {
  async createPixPayment(data: CreatePixPaymentRequest): Promise<CreatePixPaymentResponse> {
    try {
      const response = await fetch(`${PUSHINPAY_API_URL}/create-payment`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${PUSHINPAY_API_TOKEN}`,
        },
        body: JSON.stringify({
          amount: data.amount,
          product_name: data.productName,
          customer_email: data.customerEmail,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        return {
          success: false,
          error: result.message || 'Erro ao gerar PIX',
        };
      }

      return {
        success: true,
        pixCode: result.pix_code,
        transactionId: result.transaction_id,
        qrCode: result.qr_code,
      };
    } catch (error) {
      console.error('Erro ao criar pagamento PIX:', error);
      return {
        success: false,
        error: 'Erro ao conectar com o serviço de pagamento',
      };
    }
  },

  async checkPaymentStatus(transactionId: string): Promise<CheckPaymentStatusResponse> {
    try {
      const response = await fetch(`${PUSHINPAY_API_URL}/check-payment/${transactionId}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${PUSHINPAY_API_TOKEN}`,
        },
      });

      const result = await response.json();

      if (!response.ok) {
        return {
          success: false,
          status: 'pending',
          error: result.message || 'Erro ao verificar pagamento',
        };
      }

      return {
        success: true,
        status: result.status,
        redirectUrl: result.redirect_url,
      };
    } catch (error) {
      console.error('Erro ao verificar pagamento:', error);
      return {
        success: false,
        status: 'pending',
        error: 'Erro ao conectar com o serviço de pagamento',
      };
    }
  },
};
