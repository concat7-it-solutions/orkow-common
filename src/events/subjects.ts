export enum Subjects {
  // User
  UsersSrv = 'users',
  UserCreated = 'user.created',
  UserUpdated = 'user.updated',
  UserDeleted = 'user.deleted',

  // Consumer
  ConsumersSrv = 'consumers',
  ConsumerCreated = 'consumer.created',
  ConsumerUpdated = 'consumer.updated',
  ConsumerDeleted = 'consumer.deleted',

  // Auth
  AuthSrv = 'auth',

  // Profile
  ProfileSrv = 'profile',
  AddressCreated = 'address.created',
  AddressUpdated = 'address.updated',
  AddressDeleted = 'address.deleted',

  // Coupon
  CouponsSrv = 'coupons',
  CouponCreated = 'coupon.created',
  CouponUpdated = 'coupon.updated',
  CouponDeleted = 'coupon.deleted',

  // Enroll
  EnrollsSrv = 'enrolls',
  PackageCreated = 'package.created',
  PackageUpdated = 'package.updated',
  PackageDeleted = 'package.deleted',
  EnrollCreated = 'enroll.created',
  EnrollUpdated = 'enroll.updated',
  EnrollDeleted = 'enroll.deleted',
  BillingCreated = 'billing.created',
  BillingUpdated = 'billing.updated',
  BillingDeleted = 'billing.deleted',

  // Shop
  ShopsSrv = 'shops',
  ShopCreated = 'shop.created',
  ShopUpdated = 'shop.updated',
  ShopDeleted = 'shop.deleted',

  // Product
  ProductsSrv = 'products',
  ProductCreated = 'product.created',
  ProductUpdated = 'product.updated',
  ProductDeleted = 'product.deleted',

  // Order
  OrdersSrv = 'orders',
  OrderCreated = 'order.created',
  OrderUpdated = 'order.updated',
  OrderConfirmed = 'order.confirmed',
  OrderCanceled = 'order.canceled',
  OrderReturned = 'order.returned',
  OrderDeleted = 'order.deleted',
  HistoryCreated = 'history.created',

  // Payment
  PaymentsSrv = 'payments',
  PaymentCreated = 'payment.created',
  PaymentUpdated = 'payment.updated',
  PaymentDeleted = 'payment.deleted',

  // Expiration
  ExpirationsSrv = 'expirations',
  ExpirationCreated = 'expiration.created',
  ExpirationUpdated = 'expiration.updated',
  ExpirationDeleted = 'expiration.deleted',

  // Shipping
  ShippingsSrv = 'shippings',
  ShippingCreated = 'shipping.created',
  ShippingUpdated = 'shipping.updated',
  ShippingDeleted = 'shipping.deleted',

  // Review
  ReviewsSrv = 'reviews',

  // Analytic
  AnalyticsSrv = 'analytics',

  // Notification
  NotificationsSrv = 'notifications',
  NotificationCreated = 'notification.created',
}
