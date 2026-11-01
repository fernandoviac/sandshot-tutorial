import { Order } from "./order";

export default { title: "Order" };

export const Default = () => <Order lines={[["Flat white", "$4.20"], ["Cinnamon bun", "$3.50"]]} total="$7.70" />;
