// Способ получения заказа: только самовывоз или курьер.
type DeliveryMethod = "pickup" | "courier";

// Форма заказа мастерской рекламной продукции.
interface Order {
  name: string;
  price: number;
  quantity: number;
  delivery: DeliveryMethod;
  urgent: boolean;
}
