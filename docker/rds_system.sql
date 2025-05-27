-- MySQL dump 10.13  Distrib 5.7.42, for Linux (x86_64)
--
-- Host: localhost    Database: rds_system
-- ------------------------------------------------------
-- Server version	5.7.42

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `action_log`
--

DROP TABLE IF EXISTS `action_log`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `action_log` (
  `id` tinyint(4) NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `action` varchar(255) DEFAULT NULL,
  `category` tinyint(4) DEFAULT NULL,
  `detail` varchar(255) DEFAULT NULL,
  `createdAt` datetime DEFAULT CURRENT_TIMESTAMP,
  `userId` int(11) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `userId` (`userId`),
  CONSTRAINT `action_log_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `user` (`Id`)
) ENGINE=InnoDB AUTO_INCREMENT=75 DEFAULT CHARSET=utf8mb4;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `action_log`
--

LOCK TABLES `action_log` WRITE;
/*!40000 ALTER TABLE `action_log` DISABLE KEYS */;
INSERT INTO `action_log` (`id`, `name`, `action`, `category`, `detail`, `createdAt`, `userId`) VALUES (61,'finaloffinaltest','create',1,'https://rds-system.bsscommerce.com/jenkins/job/rdsm2/46/pipeline-console/','2025-05-26 02:11:55',494),(62,'finaloffinaltest','stop',1,'https://rds-system.bsscommerce.com/jenkins/job/rdsm2/47/pipeline-console/','2025-05-26 06:28:33',494),(63,'finaloffinaltest','start',1,'https://rds-system.bsscommerce.com/jenkins/job/rdsm2/48/pipeline-console/','2025-05-26 07:43:23',494),(64,'Company Account Nuno','create',4,'https://rds-system.bsscommerce.com/jenkins/job/demom2/20/pipeline-console/','2025-05-26 08:07:52',494),(65,'Core','package',7,'[\"v1.1.0.1,v1.1.0\"]','2025-05-26 08:26:39',494),(66,'Core','package',7,'[\"v1.1.0.1\"]','2025-05-26 08:26:55',494),(67,'Company Account','package',7,'[\"v1.3.2\",\"v1.3.1\",\"v1.3.0\",\"v1.2.9\",\"v1.2.8\",\"v1.2.7\",\"v1.2.6\",\"v1.2.5\",\"v1.2.4\",\"v1.2.3\"]','2025-05-26 08:29:48',494),(68,'Core','composer',7,'https://rds-system.bsscommerce.com/jenkins/job/composer/12/pipeline-console/','2025-05-26 08:50:40',494),(69,'Core','composer',7,'https://rds-system.bsscommerce.com/jenkins/job/composer/13/pipeline-console/','2025-05-26 09:48:02',494),(70,'Company Account Nuno','update',4,'https://rds-system.bsscommerce.com/jenkins/job/demom2/21/pipeline-console/','2025-05-26 10:58:56',494),(71,'Company Account Nuno','update',4,'https://rds-system.bsscommerce.com/jenkins/job/demom2/22/pipeline-console/','2025-05-26 11:03:32',494),(72,'finaloffinaltest','delete',1,'https://rds-system.bsscommerce.com/jenkins/job/rdsm2/49/pipeline-console/','2025-05-26 11:11:18',494),(73,'another-test-log','create',1,'https://rds-system.bsscommerce.com/jenkins/job/rdsm2/50/pipeline-console/','2025-05-26 17:30:10',494),(74,'another-test-log','stop',1,'https://rds-system.bsscommerce.com/jenkins/job/rdsm2/51/pipeline-console/','2025-05-26 17:31:55',494);
/*!40000 ALTER TABLE `action_log` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `bot_admin`
--

DROP TABLE IF EXISTS `bot_admin`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `bot_admin` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `uid` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `status` int(11) NOT NULL,
  `system` int(11) NOT NULL DEFAULT '0',
  `skype_id` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uid` (`uid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `bot_admin`
--

LOCK TABLES `bot_admin` WRITE;
/*!40000 ALTER TABLE `bot_admin` DISABLE KEYS */;
/*!40000 ALTER TABLE `bot_admin` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `bot_deployer`
--

DROP TABLE IF EXISTS `bot_deployer`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `bot_deployer` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `uid` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `status` int(11) NOT NULL,
  `role` int(11) NOT NULL DEFAULT '1',
  `skype_id` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uid` (`uid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `bot_deployer`
--

LOCK TABLES `bot_deployer` WRITE;
/*!40000 ALTER TABLE `bot_deployer` DISABLE KEYS */;
/*!40000 ALTER TABLE `bot_deployer` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `category`
--

DROP TABLE IF EXISTS `category`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `category` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `categoryName` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `category`
--

LOCK TABLES `category` WRITE;
/*!40000 ALTER TABLE `category` DISABLE KEYS */;
/*!40000 ALTER TABLE `category` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `conversation_data`
--

DROP TABLE IF EXISTS `conversation_data`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `conversation_data` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `skypeId` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `comment` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `content` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `date` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `conversation_data`
--

LOCK TABLES `conversation_data` WRITE;
/*!40000 ALTER TABLE `conversation_data` DISABLE KEYS */;
/*!40000 ALTER TABLE `conversation_data` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `magento_demosite_demom2`
--

DROP TABLE IF EXISTS `magento_demosite_demom2`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `magento_demosite_demom2` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` text NOT NULL,
  `username` text NOT NULL,
  `db` text NOT NULL,
  `domain` text,
  `php` text,
  `path` text,
  `modules` text NOT NULL,
  `magentoVersion` varchar(20) NOT NULL,
  `updatedAt` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=394 DEFAULT CHARSET=utf8mb4;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `magento_demosite_demom2`
--

LOCK TABLES `magento_demosite_demom2` WRITE;
/*!40000 ALTER TABLE `magento_demosite_demom2` DISABLE KEYS */;
INSERT INTO `magento_demosite_demom2` (`id`, `name`, `username`, `db`, `domain`, `php`, `path`, `modules`, `magentoVersion`, `updatedAt`) VALUES (1,'Add Multiple Products To Cart','m2addmulticart','magento2_add_muntiple_product_to_cart','https://add-multiple-products-to-cart.demom2.bsscommerce.com/men/tops-men/hoodies-and-sweatshirts-men.html','php8.1','/var/www/html/magento2-add-multiple-products-to-cart\r\n','','','2025-05-06 10:14:36'),(2,'Admin Action Log','m2_admin_action_log','magento2_admin_action_log','https://admin-action-log.demom2.bsscommerce.com/','php8.3','/var/www/html/magento2-admin-action-log\n','','','2025-05-06 10:14:36'),(3,'Admin Email Notification','m2_admin_email_notification','magento2_admin_email_notification','https://admin-email-notification.demom2.bsscommerce.com/','php7.1','/var/www/html/magento2-admin-email-notification\n','','','2025-05-06 10:14:36'),(5,'Admin Preview','m2adminpreview','magento2_admin_preview','https://admin-product-preview-plus.demom2.bsscommerce.com/push-it-messenger-bag.html','php7.1','/var/www/html/magento2-admin-preview\n','','','2025-05-06 10:14:36'),(6,'Admin Products Grid With Category','m2_admin_product_grid_category','magento2_admin_product_grid_category','https://admin-product-grid-with-category.demom2.bsscommerce.com/','php7.3','/var/www/html/magento2-admin-product-grid-category\n','','','2025-05-06 10:14:36'),(7,'Admin Shipping Payment Method','m2_admin_shipping_method','m2_admin_shipping_method','https://admin-shipping-payment-method.demom2.bsscommerce.com/','php8.2','/var/www/html/magento-2-admin-shipping-payment-method','','','2025-05-06 10:14:36'),(8,'Advanced Review','m2_advanced_review','magento2_advanced_review','https://advanced-review.demom2.bsscommerce.com/fusion-backpack.html','php8.2','/var/www/html/magento2-advanced-review\n','','','2025-05-06 10:14:36'),(9,'Ajax Cart','ajax-cart-m2','ajax_cart','https://ajax-add-to-cart.demom2.bsscommerce.com/ajax-add-to-cart-test.html','php7.3','/var/www/html/ajax-add-to-cart-magento2\n','','','2025-05-06 10:14:36'),(10,'Auto Cancel Order','m2autocancerorder','m2_auto_cancel_order','https://auto-cancel-order.demom2.bsscommerce.com/push-it-messenger-bag.html','php8.1','/var/www/html/magento2-auto-cancel-order\r\n','','','2025-05-06 10:14:36'),(12,'B2bRegistration','m2_b2b_regitration','magento2_b2b_registration','https://b2b-registration.demom2.bsscommerce.com/b2b-customer-create','php7.4','/var/www/html/magento2-b2b-registration\n','','','2025-05-06 10:14:36'),(13,'Bundle Option Image','m2_bundle_option_image','magento2_bundle_option_image','https://bundle-option-image.demom2.bsscommerce.com/men-s-slim-fit-suit.html','php7.1','/var/www/html/magento2-bundle-option-image\n','','','2025-05-06 10:14:36'),(14,'Frontend Cancel Order','m2_frontend_order_cancel','m2_frontend_order_cancel','https://frontend-order-cancel.demom2.bsscommerce.com/','php7.1','/var/www/html/magento2-frontend-order-cancel\n','','','2025-05-06 10:14:36'),(16,'Catalog Permission','m2_catalog_permission','m2_catalog_permission','https://catalog-permission.demom2.bsscommerce.com/','php7.3','/var/www/html/magento2-catalog-permission\n','','','2025-05-06 10:14:36'),(17,'Catalog Rule Per Store View','m2cprs','catalog_price_rule_storeview','https://catalog-price-rule-per-store-view.demom2.bsscommerce.com/gear/bags.html','php7.3','/var/www/html/magento2-catalog-price-rule-storeview\n','','','2025-05-06 10:14:36'),(18,'Import Export Categories','m2_import_export_category','magento2_import_export_categories','https://import-export-categories.demom2.bsscommerce.com/','php7.1','/var/www/html/magento2-import-export-categories\n','','','2025-05-06 10:14:36'),(19,'Checkout Custom Field','m2checkoutfield','magento2_checkout_custom_field','https://checkout-custom-field.demom2.bsscommerce.com/cartadd/index/index/','php7.1','/var/www/html/magento2-checkout-custom-field\r\n','','','2025-05-06 10:14:36'),(20,'Checkout Success Page','m2_checkout_success_page','magento2_checkout_success_page','https://checkout-success-page.demom2.bsscommerce.com/checkoutsuccess/test/success/','php7.3','/var/www/html/magento2-checkout-success-page\n','','','2025-05-06 10:14:36'),(21,'Checkout With Display Currency','m2checkoutdisplaycurrency','m2_checkout_display_currentcy','https://checkout-with-display-currency.demom2.bsscommerce.com/luma-analog-watch.html','php7.1','/var/www/html/magento2-checkout-display-currency\n','','','2025-05-06 10:14:36'),(23,'Import Export Cms Page','m2_import_export_cms_page','m2_import_export_cms_page','https://import-export-cms-page.demom2.bsscommerce.com/admin','php7.3','/var/www/html/magento2-import-export-cms-page\n','','','2025-05-06 10:14:36'),(24,'Company Account','m2_company_account','magento2_company_account','https://company-account.demom2.bsscommerce.com/customer/account/login/','php8.1','/var/www/html/magento2-company-account\n','','','2025-05-06 10:14:36'),(26,'Company Credit','m2_company_credit','m2_company_credit','https://company-credit.demom2.bsscommerce.com/','php7.4','/var/www/html/magento2-company-credit\n','','','2025-05-06 10:14:36'),(27,'Configuable Product Grid Table View','m2cpgtv','magento2_configurable_product_grid_table_view','https://configurable-product-grid-table-view.demom2.bsscommerce.com/chaz-kangeroo-hoodie.html','php7.4','/var/www/html/magento2-configurable-product-grid-table-view\n','','','2025-05-06 10:14:36'),(28,'Configurable Matrix View','m2cpmv','m2_configurable_product_matrix_view','https://configurable-product-matrix-view.demom2.bsscommerce.com/montana-wind-jacket.html','php7.1','/var/www/html/magento2-configurable-product-matrix-view\n','','','2025-05-06 10:14:36'),(30,'Configurable Product Wholesale Display','m2_wholesale_display','m2_configurable_wholesale_display','https://configurable-product-wholesale-display.demom2.bsscommerce.com/hero-hoodie.html','php7.3','/var/www/html/magento2-configurable-product-wholesale-display\n','','','2025-05-06 10:14:36'),(31,'Convert Image To Webp','m2_convert_image_webp','m2_convert_image_webp','https://convert-image-webp.demom2.bsscommerce.com/','php7.4','/var/www/html/magento2-convert-image-webp\n','','','2025-05-06 10:14:36'),(32,'Cookie Notice','m2_eu_cookie_alert','magento2_eu_cookie_alert','https://cookie-alert.demom2.bsscommerce.com/women/tops-women/jackets-women.html','php8.2','/var/www/html/magento2-eu-cookie-alert\r\n','','','2025-05-06 10:14:36'),(33,'Custom Attribute Position','m2_custom_attribute_position','m2_custom_attribute_position','https://custom-attribute-position.demom2.bsscommerce.com/','php8.1','/var/www/html/m2-custom-attribute-position\n','','','2025-05-06 10:14:36'),(34,'Custom Option Absolute Price Quantity','m2_custom_option_absolute','magento2_custom_option_absolute_price_quantity','https://custom-option-absolute-price.demom2.bsscommerce.com/aim-analog-watch.html','php8.2','/var/www/html/magento2-custom-option-absolute-price-quantity\n','','','2025-05-06 10:14:36'),(36,'Custom Option Image','m2_custom_option_image','magento2_custom_option_image','https://custom-option-image.demom2.bsscommerce.com/gorgeous-gemstone-necklace.html','php7.1','/var/www/html/magento2-custom-option-image\n','','','2025-05-06 10:14:36'),(37,'Custom Option Template','m2_custom_option_template','magento2_custom_option_template','https://custom-option-template.demom2.bsscommerce.com/joust-duffle-bag.html','php8.1','/var/www/html/magento2-custom-option-template\n','','','2025-05-06 10:14:36'),(38,'Custom Order Number','m2_custom_order_number','magento2_custom_order_number','https://custom-order-number.demom2.bsscommerce.com/aim-analog-watch.html','php7.1','/var/www/html/magento2-custom-order-number\n','','','2025-05-06 10:14:36'),(39,'Custom Pricing','m2_custom_pricing','m2_custom_pricing','https://custom-pricing.demom2.bsscommerce.com/gear/bags.html','php8.2','/var/www/html/magento2-custom-pricing\n','','','2025-05-06 10:14:36'),(41,'Custom Shipping Method','m2_custom_shipping_method','m2_custom_shipping_method','https://custom-shipping-method.demom2.bsscommerce.com/','php7.3','/var/www/html/magenot-2-custom-shipping-method\n','','','2025-05-06 10:14:36'),(42,'Customer Approval','m2_customer_approval','magento2_customer_approval','https://customer-approval.demom2.bsscommerce.com/customer/account/create/','php7.4','/var/www/html/magento2-customer-approval\n','','','2025-05-06 10:14:36'),(43,'Customer Attributes','m2_customer_attribute','magento2_customer_attribute','https://customer-attribute.demom2.bsscommerce.com/customer/account/create/','php8.1','/var/www/html/magento2-customer-attribute\n','','','2025-05-06 10:14:36'),(44,'Customer To SubUser','customer_to_subuser','customer_to_subuser','https://customer-to-subuser.demom2.bsscommerce.com/','php7.4','/var/www/html/customer-to-subuser\n','','','2025-05-06 10:14:36'),(45,'Customers Also Bought Also Viewed','m2_also_bought_view','magento2_also_bought_view','https://also-bought-view.demom2.bsscommerce.com/luma-analog-watch.html','php8.1','/var/www/html/magento2-also-bought-view\n','','','2025-05-06 10:14:36'),(46,'DeferJS','m2_defer_javascript','magento2_defer_javascript','https://defer-javascript.demom2.bsscommerce.com/','php7.1','/var/www/html/magento2-defer-javascript\n','','','2025-05-06 10:14:36'),(47,'Delete Order','delete-order-magento2','delete_order','https://delete-order.demom2.bsscommerce.com/','php8.2','/var/www/html/delete-order-magento2','','','2025-05-06 10:14:36'),(48,'Dependent Custom Option','m2_dependent_custom_options','magento2_dependent_custom_options_new','https://dependent-custom-options.demom2.bsscommerce.com/joust-duffle-bag.html','php8.3','/var/www/html/magento2-dependent-custom-options\n','','','2025-05-06 10:14:36'),(49,'Disable Compare','m2_disable_compare','magento2_disable_compare','https://disable-compare.demom2.bsscommerce.com/fusion-backpack.html','php8.2','/var/www/html/magento-2-free-extensions','','','2025-05-06 10:14:36'),(50,'Duplicate Category','m2_duplicate_category','magento2_duplicate_category','https://duplicate-category.demom2.bsscommerce.com/','php7.1','/var/www/html/magento2-duplicate-category\n','','','2025-05-06 10:14:36'),(51,'Duplicate Cms Page Block','m2_duplicate_cms_page_blog','magento2_duplicate_cms_page_blog','https://duplicate-cms-page-block.demom2.bsscommerce.com/','php7.1','/var/www/html/magento2-duplicate-cms-page-block\n','','','2025-05-06 10:14:36'),(52,'Facebook Pixel','m2_facebook_pixel','m2_facebook_pixel','https://facebook-pixel.demom2.bsscommerce.com/','php8.2','/var/www/html/magento-2-facebook-pixel','','','2025-05-06 10:14:36'),(53,'Faqs','magento2_faqs','magento2_faqs','https://faqs.demom2.bsscommerce.com/faqs/','php7.1','/var/www/html/magento2-faqs\n','','','2025-05-06 10:14:36'),(54,'FastOrder','m2_wholesale-fast-order','wholesale_fast_order','https://wholesale-fast-order.demom2.bsscommerce.com/fast-order','php7.4','/var/www/html/wholesale-fast-order-magento2\n','','','2025-05-06 10:14:36'),(55,'Force Login','m2_force_login','magento2_force_login','https://force-login.demom2.bsscommerce.com/','php8.2','/var/www/html/magento2-force-login\n','','','2025-05-06 10:14:36'),(56,'Free Shipping Bar','m2_free_shipping_bar','magento2_free_shipping_bar','https://free-shipping-bar.demom2.bsscommerce.com/','php7.1','/var/www/html/magento2-free-shipping-bar\n','','','2025-05-06 10:14:36'),(57,'Frequently Bought Together','m2_frequently_bought','magento2_frequently_bought','https://frequently-bought-together.demom2.bsscommerce.com/push-it-messenger-bag.html','php7.1','/var/www/html/magento2-frequently-bought-together\n','','','2025-05-06 10:14:36'),(58,'Gallery Images','image-gallery-m2','image_gallery_m2','https://image-gallery.demom2.bsscommerce.com/gallery','php7.1','/var/www/html/image-gallery-magento2\n','','','2025-05-06 10:14:36'),(59,'GeoIP Auto Switch Store','m2_geoip_auto_switch','magento2_geoip_auto_switch_store','https://geoip-store-switcher.demom2.bsscommerce.com/','php8.3','/var/www/html/magento2-geoip-auto-switch-store\n','','','2025-05-06 10:14:36'),(60,'Gift Card','m2_gift_cart','magento2_gift_cart','https://gift-card.demom2.bsscommerce.com/happy-new-year.html','php7.1','/var/www/html/magento2-gift-cart\n','','','2025-05-06 10:14:36'),(61,'Grouped Product Option','m2_grouped_product_custom_option','magento2_group_custom_option','https://grouped-product-with-custom-options.demom2.bsscommerce.com/street-set-for-men.html','php7.1','/var/www/html/magento2-grouped-product-with-custom-options\n','','','2025-05-06 10:14:36'),(62,'Guest To Customer','m2_guest_customer','magento2_guest_to_customer','https://guest-to-customer.demom2.bsscommerce.com/','php8.3','/var/www/html/magento2-guest-to-customer\n','','','2025-05-06 10:14:36'),(63,'Hide Price','m2_hide_price','magento2_hideprice','https://hide-price.demom2.bsscommerce.com/gear.html','php7.3','/var/www/html/magento2-hide-price\n','','','2025-05-06 10:14:36'),(86,'Improved Product Sorting','m2_improved_product_sorting','m2_improved_product_sorting','https://improved-product-sorting.demom2.bsscommerce.com/tesst.html','php8.2','/var/www/html/magento2-improved-product-sorting\n','','','2025-05-06 10:14:36'),(87,'Infinite Scroll','infinite-scroll-m2','infinite_scroll','https://infinite-scroll.demom2.bsscommerce.com/women/tops-women.html','php7.1','/var/www/html/infinite-scroll-magento2\n','','','2025-05-06 10:14:36'),(88,'Inventory Report','m2_inventory_report','magento2_inventory_report','https://inventory-report.demom2.bsscommerce.com/','php8.1','/var/www/html/magento2-inventory-report\n','','','2025-05-06 10:14:36'),(89,'Seo Layer Navigation','m2_seo_layered_navigation','m2_seo_layered_navigation','https://layered-navigation.demom2.bsscommerce.com/women/tops-women/jackets-women.html','php7.4','/var/www/html/magento2-layered-navigation\n','','','2025-05-06 10:14:36'),(90,'Lazy Image Loader','lazyimagem2','lazy_image_loader_m2','https://lazy-image-loader.demom2.bsscommerce.com/','php7.1','/var/www/html/lazy-image-loader-magento2\n','','','2025-05-06 10:14:36'),(91,'Limit Order Qty for Customer Group','limit_order_qty_product','limit_order_qty_product','https://limit-order-quantity-product.demom2.bsscommerce.com/','php8.1','/var/www/html/limit-order-quantity-product\n','','','2025-05-06 10:14:36'),(92,'Limit cart qty(Minimum Order Quantity)','m2_limit_cart_qty','m2_limit_cart_qty','https://limit-cart-quantity.demom2.bsscommerce.com/','php7.1','/var/www/html/magento2-limit-cart-quantity\n','','','2025-05-06 10:14:36'),(93,'Login As Customer','m2_login_as_customer','m2_login_as_customer','https://login-as-customer.demom2.bsscommerce.com/','php7.3','/var/www/html/magento-2-login-as-customer\n','','','2025-05-06 10:14:36'),(94,'Maintenance','m2_maintenance_page','m2_maintenance_page','https://maintenance-page.demom2.bsscommerce.com/maintenance','php7.1','/var/www/html/magento-2-maintenance-page\n','','','2025-05-06 10:14:36'),(95,'Mega Menu','m2_mega_menu_new','m2_mega_menu','https://mega-menu.demom2.bsscommerce.com/','php7.4','/var/www/html/magento2-mega-menu\n','','','2025-05-06 10:14:36'),(96,'Min Max Amount Order Per Cate','limit_order_amount_cate','limit_order_amount_cate','https://limit-order-amount-category.demom2.bsscommerce.com/','php7.4','/var/www/html/limit-order-amountper-category\n','','','2025-05-06 10:14:36'),(97,'Min Max Qty Order Per Cate','min_max_order_category','min_max_order_quantity_per_category','https://min-max-order-quantity.demom2.bsscommerce.com/gear/bags.html','php7.1','/var/www/html/min-max-order-quantity-per-category\n','','','2025-05-06 10:14:36'),(98,'Min Qty Configurable Product','m2_minimum_qty_configurable','magento2_minimum_qty_configurable_product','https://minimum-qty-configurable-product.demom2.bsscommerce.com/hero-hoodie.html','php7.1','/var/www/html/magento2-minimum-qty-configurable-product\n','','','2025-05-06 10:14:36'),(99,'Multi Store View Pricing','m2_multiple_store_pricing','multi_storeview_price','https://multiple-store-view-pricing.demom2.bsscommerce.com/push-it-messenger-bag.html','php7.4','/var/www/html/multiple-store-view-pricing-magento2\n','','','2025-05-06 10:14:36'),(102,'MultiWishlist','m2_multiplewishlist','magento2_multiwishlist','https://multiple-wishlists.demom2.bsscommerce.com/wishlist/','php8.2','/var/www/html/magento2-multiwishlist\n','','','2025-05-06 10:14:36'),(103,'Import Export Newsletter','m2_import_export_newsletter','m2_import_export_newsletter','https://import-export-newsletter.demom2.bsscommerce.com/','php7.1','/var/www/html/magento2-import-export-newsletter\n','','','2025-05-06 10:14:36'),(104,'One Step Checkout','m2-osc','magento2_one_step_checkout','https://one-step-checkout.demom2.bsscommerce.com/joust-duffle-bag.html','php8.3','/var/www/html/magento2-one-step-checkout','','','2025-05-06 10:14:36'),(105,'Minimum Order Amount For Customer Group','m2_min_order_amount_customer','min_order_amount_customer_group','https://min-order-amount-customer-group.demom2.bsscommerce.com/fusion-backpack.html','php7.3','/var/www/html/min-order-amount-customer-group-magento2\n','','','2025-05-06 10:14:36'),(106,'Order Delivery Date','m2_order_delivery_date','m2_order_delivery_date','https://order-delivery-date.demom2.bsscommerce.com/cartadd/index/index','php7.4','/var/www/html/magento2-order-delivery-date\r\n','','','2025-05-06 10:14:36'),(108,'Order Details','order_details_success_page','order_details_on_success_page','https://order-details-on-success-page.demom2.bsscommerce.com/cartadd/index/index/','php7.3','/var/www/html/order-details-on-success-page\r\n','','','2025-05-06 10:14:36'),(109,'Import Export Order ','m2_import_export_order','m2_import_export_order','https://import-export-order.demom2.bsscommerce.com/','php8.3','/var/www/html/magento2-import-export-order\n','','','2025-05-06 10:14:36'),(110,'Order Restriction','order_restriction','order_restriction','https://order-restriction.demom2.bsscommerce.com/','php7.4','/var/www/html/order-restriction\r\n','','','2025-05-06 10:14:36'),(111,'Shipping Payment Method per Customer Group','m2_shipping_payment_customer','magento2_shipping_payment_customer_group','https://shipping-and-payment-method-per-customer-group.demom2.bsscommerce.com/cartadd/index/','php8.3','/var/www/html/magento2-shipping-payment-customer-group','','','2025-05-06 10:14:36'),(112,'Popup','magento2_popup','magento2_popup','https://popup.demom2.bsscommerce.com/','php8.2','/var/www/html/magento2-popup\n','','','2025-05-06 10:14:36'),(113,'Pre Order','m2_pre_order','magento2_pre_order','https://pre-order.demom2.bsscommerce.com/joust-duffle-bag.html','php7.3','/var/www/html/magento2-pre-order\n','','','2025-05-06 10:14:36'),(115,'Previous Next Product','m2_previous_next','m2_previous_next','https://previous-next-product.demom2.bsscommerce.com/men/tops-men.html','php7.1','/var/www/html/magento2-previous-next-product\n','','','2025-05-06 10:14:36'),(116,'Product Attachment','m2_product_attachment','magento2_product_attachment','https://product-attachments.demom2.bsscommerce.com/strive-shoulder-pack.html','php7.1','/var/www/html/magento2-product-attachment\n','','','2025-05-06 10:14:36'),(117,'Import Export Product Attributes','m2_import_export_product','m2_import_export_product_attributes','https://import-export-product-attributes.demom2.bsscommerce.com/','php7.1','/var/www/html/magento2-import-export-product-attributes\n','','','2025-05-06 10:14:36'),(118,'Product Custom Tabs','m2_product_custom_tabs','magento2_product_custom_tabs','https://product-custom-tabs.demom2.bsscommerce.com/desiree-fitness-tee.html','php7.3','/var/www/html/magento2-product-custom-tabs\n','','','2025-05-06 10:14:36'),(120,'Product Grid Inline Editor','m2_product_grid_inline_editor','m2_product_grid_inline_editor','https://product-grid-inline-editor.demom2.bsscommerce.com/','php7.1','/var/www/html/magento2-product-grid-inline-editor\n','','','2025-05-06 10:14:36'),(121,'Product Images By Customer','m2_product_image_customer','m2_product_image_customer','https://magento2-product-image-customer.demom2.bsscommerce.com/','php7.1','/var/www/html/magento2-product-image-customer','','','2025-05-06 10:14:36'),(122,'Product Label','m2_product_label_pro','m2_product_label_pro','https://product-label.demom2.bsscommerce.com/gear/bags.html','php7.3','/var/www/html/magento2-product-label-pro\n','','','2025-05-06 10:14:36'),(123,'Product Questions','m2_product_questions','m2_product_questions','https://product-questions.demom2.bsscommerce.com/push-it-messenger-bag.html','php8.1','/var/www/html/magento2-product-questions\n','','','2025-05-06 10:14:36'),(124,'Out Of Stock Notification','m2_stock_notification','m2_stock_notification','https://out-of-stock-notification.demom2.bsscommerce.com/bss-category01.html','php8.3','/var/www/html/magento2-stock-notification\r\n','','','2025-05-06 10:14:36'),(127,'Product Tags','m2_product_tags','m2_product_tags','https://product-tags.demom2.bsscommerce.com/','php8.1','/var/www/html/magento-2-product-tags\n','','','2025-05-06 10:14:36'),(128,'Products Widget Slider','m2_products_widget_slider','m2_products_widget_slider','https://products-widget-slider.demom2.bsscommerce.com/home','php7.4','/var/www/html/magento2-products-widget-slider','','','2025-05-06 10:14:36'),(129,'Promotion Bar','m2_promotion_bar','magento2_promotion_bar','https://promotion-bar.demom2.bsscommerce.com/','php8.2','/var/www/html/magento2-promotion-bar\n','','','2025-05-06 10:14:36'),(131,'Quantity Dropdown','m2_quantity_dropdown','magento2_quantity_dropdown','https://quantity-dropdown.demom2.bsscommerce.com/fusion-backpack.html','php7.4','/var/www/html/magento2-quantity-dropdown\n','','','2025-05-06 10:14:36'),(132,'Quickview','m2_quick_view','magento2_quick_view','https://quick-view.demom2.bsscommerce.com/gear/quick-view-demo.html','php8.2','/var/www/html/magento2-quick-view/','','','2025-05-06 10:14:36'),(133,'Quote Extension','magento2_request_to_quote','magento2_request_to_quote','https://request-to-quote.demom2.bsscommerce.com/r4q-product.html','php7.4','/var/www/html/magento2-request-to-quote\n','','','2025-05-06 10:14:36'),(134,'Refund Request','m2_refund_request_customer','m2_refund_request_customer','https://refund-request-by-customer.demom2.bsscommerce.com/push-it-messenger-bag.html','php7.1','/var/www/html/magento2-refund-request-by-customer\n','','','2025-05-06 10:14:36'),(135,'Reorder Product List','m2_reorder_product','magento2_reorder_product','https://reorder-product-list.demom2.bsscommerce.com/customer/account/login/','php8.2','/var/www/html/magento2-reorder-products-list\n','','','2025-05-06 10:14:36'),(136,'Review Reminder','m2_review_reminder','m2_review_reminder','https://review-reminder.demom2.bsscommerce.com/','php8.2','/var/www/html/magento2-review-reminder\n','','','2025-05-06 10:14:36'),(137,'Reviews Import','m2_import_export_review','magento2_import_export_review','https://import-export-product-reviews.demom2.bsscommerce.com/','php7.1','/var/www/html/magento2-import-export-reviews\n','','','2025-05-06 10:14:36'),(138,'Reward Point','m2_reward_point','m2_reward_point','https://reward-points.demom2.bsscommerce.com/push-it-messenger-bag.html','php8.2','/var/www/html/magento2-reward-point\n','','','2025-05-06 10:14:36'),(140,'Sales Rep','m2_sales_rep','m2_sales_rep','https://sales-rep.demom2.bsscommerce.com/customer/account/login/','php8.2','/var/www/html/m2-sales-rep\n','','','2025-05-06 10:14:36'),(146,'Seo Suite','m2_seo_suite','magento2_seo_suite','https://seo-extension.demom2.bsscommerce.com/','php8.2','/var/www/html/magento2-seo-suite\n','','','2025-05-06 10:14:36'),(148,'Shopping CartRule Per Store View','m2_shopping_cart_storeview','m2_shopping_cart_storeview','https://shopping-cart-storeview.demom2.bsscommerce.com/','php7.1','/var/www/html/magento2-shopping-cart-storeview\n','','','2025-05-06 10:14:36'),(150,'Simple Detail Grouped Product','m2_simple_details_group_product','m2_simple_details_group_product','https://simple-details-group-product.demom2.bsscommerce.com/street-set-for-men.html','php7.1','/var/www/html/magento2-simple-details-group-product\n','','','2025-05-06 10:14:36'),(151,'Simple detail configurable product','m2_simple_detail','m2_simple_detail_configurable','https://simple-details-on-configurable-product.demom2.bsscommerce.com/oslo-trek-hoodie+color-Brown+size-XS','php7.4','/var/www/html/magento2-simple-details-configurable-product\n','','','2025-05-06 10:14:36'),(153,'Size Chart','m2_size_chart','magento2_size_chart','https://size-chart.demom2.bsscommerce.com/logan-heattec-reg-tee.html','php7.4','/var/www/html/magento2-size-chart\n','','','2025-05-06 10:14:36'),(155,'Social Login','user','ajax_social_login','https://ajax-social-login.demom2.bsscommerce.com/','php7.4','/var/www/html/magento2-ajax-social-login-new\r\n','','','2025-05-06 10:14:36'),(156,'Store Credit','m2_store_credit','magento2_store_credit','https://store-credit.demom2.bsscommerce.com/storecredit/customer/account/','php7.4','/var/www/html/magento2-store-credit\n','','','2025-05-06 10:14:36'),(157,'Store view Flags','m2_storeview_flag','m2_storeview_flag','https://storeview-flag.demom2.bsscommerce.com/','php8.2','/var/www/html/magento-2-storeview-flag','','','2025-05-06 10:14:36'),(158,'Tax Per Store View','m2_tax_store_view','magento2_tax_per_store_view','https://tax-per-store-view.demom2.bsscommerce.com/strive-shoulder-pack.html','php7.1','/var/www/html/magento2-tax-per-store-view\n','','','2025-05-06 10:14:36'),(159,'Import Export UrlRewrite','m2_import_export_url_rewrites','magento2_import_export_url_rewrites','https://import-export-url-rewrites.demom2.bsscommerce.com/','php7.1','/var/www/html/magento2-import-export-url-rewrites\n','','','2025-05-06 10:14:36'),(160,'Import Export WishlistItem','m2_import_export_wishlish','magento2_import_export_wishlish_item','https://import-export-wishlish.demom2.bsscommerce.com/','php7.3','/var/www/html/magento2-import-export-wishlish-item\n','','','2025-05-06 10:14:36'),(161,'b2b wholesale package basic','b2b_wholesale_package_basic','b2b_wholesale_package_basic','https://b2b-wholesale-package-basic.demom2.bsscommerce.com/','php7.4','/var/www/html/b2b-wholesale-package-basic','','','2025-05-06 10:14:36'),(162,'b2b wholesale package pro','b2b_wholesale_package_pro','b2b_wholesale_package_pro','https://b2b-wholesale-package-pro.demom2.bsscommerce.com/','php7.4','/var/www/html/b2b-wholesale-package-pro','','','2025-05-06 10:14:36'),(163,'b2b wholesale package premium','b2b_wholesale_package_premium','b2b_wholesale_package_premium','https://b2b-wholesale-package-premium.demom2.bsscommerce.com/','php7.4','/var/www/html/b2b-wholesale-package-premium','','','2025-05-06 10:14:36'),(164,'b2b registration login combo','m2_b2b_registration_login','m2_b2b_registration_login','https://b2b-ext-registration-login.demom2.bsscommerce.com/bss-category01.html','php7.3','/var/www/html/magento-2-b2b-registration-login-extension\n','','','2025-05-06 10:14:36'),(165,'B2B Account Management Kit','coorporate_account_management','coorporate_account_management','https://coorporate-account-management.demom2.bsscommerce.com/b2b-customer-create','php7.4','/var/www/html/coorporate-account-management\n','','','2025-05-06 10:14:36'),(166,'import export combo','m2_import_export_combo','m2_import_export_combo','https://import-export-combo.demom2.bsscommerce.com/','php7.3','/var/www/html/magento-2-import-export-combo\n','','','2025-05-06 10:14:36'),(167,'administration package','m2_administration_package','m2_administration_package','https://administration-package.demom2.bsscommerce.com/','php7.4','/var/www/html/magento2-administration-package\n','','','2025-05-06 10:14:36'),(168,'b2c package','m2_b2c_package','m2_b2c_package','https://b2c-package.demom2.bsscommerce.com/','php7.4','/var/www/html/magento2-b2c-package\n','','','2025-05-06 10:14:36'),(171,'checkout suite','checkout_suite','checkout_suite','https://checkout-suite.demom2.bsscommerce.com/cartadd/index/index','php7.1','/var/www/html/checkout-suite\n','','','2025-05-06 10:14:36'),(172,'Advanced Custom Options','advanced_custom_options','advanced_custom_options','https://advanced-custom-options.demom2.bsscommerce.com/endurance-watch.html','php8.3','/var/www/html/advanced-custom-options\n','','','2025-05-06 10:14:36'),(173,'Call For Price','m2advancedhideprice','callforprice','https://hide-price-call-for-price.demom2.bsscommerce.com/gear/bags/hide-price-call-for-price-demo.html','php7.4','/var/www/html/magento2-call-for-price','','','2025-05-06 10:14:36'),(175,'Improved Configurable Products','improved_configurable_product','improved_configurable_product','https://improved-configurable-product.demom2.bsscommerce.com/erika-running-short+size-28+color-Purple','php7.4','/var/www/html/improved-configurable-product','','','2025-05-06 10:14:36'),(176,'best-m2-extension-combo','best_m2_ex_combo','best_m2_ex_combo','https://best-m2-extension-combo.demom2.bsscommerce.com/','php8.1','/var/www/html/best-m2-extension-combo','','','2025-05-06 10:14:36'),(178,'hyva-wholesale-fast-order','hyva_wholesale_fast_order','hyva_wholesale_fast_order','https://hyva-wholesale-fast-order.demom2.bsscommerce.com/','php8.1','/var/www/html/hyva-wholesale-fast-order','','','2025-05-06 10:14:36'),(180,'Hyva Customer Attribute','hyva_customer_atributes','hyva_customer_atributes','https://hyva-customer-attributes.demom2.bsscommerce.com/','php8.2','/var/www/html/hyva-customer-attributes','','','2025-05-06 10:14:36'),(181,'hyva-b2b-registration','hyva_b2b_registration','hyva_b2b_registration','https://hyva-b2b-registration.demom2.bsscommerce.com/','php8.1','/var/www/html/hyva-b2b-registration','','','2025-05-06 10:14:36'),(185,'hyva-force-login','hyva_force_login','hyva_force_login','https://hyva-force-login.demom2.bsscommerce.com/','php8.1','/var/www/html/hyva-force-login','','','2025-05-06 10:14:36'),(193,'dynamic-category','dynamic_category','dynamic_category','https://dynamic-category.demom2.bsscommerce.com/','php8.2','/var/www/html/dynamic-category','','','2025-05-06 10:14:36'),(194,'hyva-ga4','hyva_ga4','hyva_ga4','https://hyva-ga4.demom2.bsscommerce.com/','php8.1','/var/www/html/hyva-ga4','','','2025-05-06 10:14:36'),(195,'chatgpt','chatgpt','chatgpt','https://chatgpt.demom2.bsscommerce.com/','php8.2','/var/www/html/chatgpt','','','2025-05-06 10:14:36'),(200,'ga4','ga4','ga4','https://ga4.demom2.bsscommerce.com/','php8.2','/var/www/html/ga4','','','2025-05-06 10:14:36'),(214,'Improved Admin Product Grid','improved_admin_product_grid','improved_admin_product_grid','https://improved-admin-product-grid.demom2.bsscommerce.com/','php7.1','/var/www/html/improved-admin-product-grid','','','2025-05-06 10:14:36'),(215,'cookie-consent','cookie_consent','cookie_consent','https://cookie-consent.demom2.bsscommerce.com/','php8.2','/var/www/html/cookie-consent','','','2025-05-06 10:14:36'),(221,'b2b-premium-hyva','b2b_premium_hyva','b2b_premium_hyva','https://b2b-premium-hyva.demom2.bsscommerce.com/','php8.2','/var/www/html/b2b-premium-hyva','','','2025-05-06 10:14:36'),(269,'Bulk Order Processing Kit','fasten_ordering_process','fasten_ordering_process','https://fasten-ordering-process.demom2.bsscommerce.com/','php7.3','/var/www/html/fasten-ordering-process','','','2025-05-06 10:14:36'),(271,'Hyva Simple Detail Configurable Product','hyva_sdcp','hyva_sdcp','https://hyva-simple-details-configurable-product.demom2.bsscommerce.com/','php8.2','/var/www/html/hyva-simple-details-configurable-product','','','2025-05-06 10:14:36'),(272,'Hyva Multiple Wishlist','hyva_multiple_wishlists','hyva_multiple_wishlists','https://hyva-multiple-wishlists.demom2.bsscommerce.com/','php8.2','/var/www/html/hyva-multiple-wishlists','','','2025-05-06 10:14:36'),(273,'Hyva Multi Store View Pricing','hyva_msvp','hyva_msvp','https://hyva-multiple-store-view-pricing.demom2.bsscommerce.com/','php8.2','/var/www/html/hyva-msvp','','','2025-05-06 10:14:36'),(274,'Hyva Custom Option Image','hyva_custom_option_image','hyva_custom_option_image','https://hyva-custom-option-image.demom2.bsscommerce.com/','php8.2','/var/www/html/hyva-custom-option-image','','','2025-05-06 10:14:36'),(275,'Hyva Out Of Stock Notification','hyva_stock_noti','hyva_stock_noti','https://hyva-stock-notification.demom2.bsscommerce.com/','php8.2','/var/www/html/hyva-stock-noti','','','2025-05-06 10:14:36'),(276,'Hyva Convert Webp','hyva_convert_webp','hyva_convert_webp','https://hyva-convert-image-webp.demom2.bsscommerce.com/','php8.2','/var/www/html/hyva-convert-webp','','','2025-05-06 10:14:36'),(277,'Hyva Request To Quote','hyva_r4q','hyva_r4q','https://hyva-request-to-quote.demom2.bsscommerce.com/','php8.2','/var/www/html/hyva-r4q','','','2025-05-06 10:14:36'),(278,'Hyva Configurable Grid Table View','hyva_configurable_grid_view','hyva_configurable_grid_view','https://hyva-configurable-grid-view.demom2.bsscommerce.com/','php8.2','/var/www/html/hyva-configurable-grid-view','','','2025-05-06 10:14:36'),(279,'Hyva Popup','hyva_popup','hyva_popup','https://hyva-popup.demom2.bsscommerce.com/','php8.2','/var/www/html/hyva-popup','','','2025-05-06 10:14:36'),(280,'instagram-feed','instagram_feed','instagram_feed','https://instagram-feed.demom2.bsscommerce.com/','php8.2','/var/www/html/instagram-feed','','','2025-05-06 10:14:36'),(281,'Hyva Cookie Consent','hyva_cookie_consent','hyva_cookie_consent','https://hyva-cookie-consent.demom2.bsscommerce.com/','php8.2','/var/www/html/hyva-cookie-consent','','','2025-05-06 10:14:36'),(282,'Hyva Quick View','hyva_quick_view','hyva_quick_view','https://hyva-quick-view.demom2.bsscommerce.com/','php8.2','/var/www/html/hyva-quick-view','','','2025-05-06 10:14:36'),(283,'Hyva Instagram Feed','hyva_instagram_feed','hyva_instagram_feed','https://hyva-instagram-feed.demom2.bsscommerce.com/','php8.2','/var/www/html/hyva-instagram-feed','','','2025-05-06 10:14:36'),(287,'Hyva Improved Configurable Product','hyva_improved_configurable','hyva_improved_configurable','https://hyva-improved-configurable.demom2.bsscommerce.com/','php8.2','/var/www/html/hyva-improved-configurable','','','2025-05-06 10:14:36'),(323,'Hyva Hide Price','hyva_hide_price','hyva_hide_price','https://hyva-hide-price.demom2.bsscommerce.com/','php8.1','/var/www/html/hyva-hide-price','','','2025-05-06 10:14:36'),(336,'Hyva One Step Checkout','hyva_one_step_checkout','hyva_one_step_checkout','https://hyva-one-step-checkout.demom2.bsscommerce.com/','php8.3','/var/www/html/hyva-one-step-checkout','','','2025-05-06 10:14:36'),(370,'Auto Invoices','auto_invoices','auto_invoices','https://auto-invoices.demom2.bsscommerce.com/breathe-easy-tank.html','php8.2','/var/www/html/auto-invoices','','','2025-05-06 10:14:36'),(371,'draft-checkout-custom-field','draft_checkout_custom_field','draft_checkout_custom_field','https://draft-checkout-custom-field.demom2.bsscommerce.com/','php8.3','/var/www/html/draft-checkout-custom-field','','','2025-05-06 10:14:36'),(372,'draft-gift-card','draft_gift_card','draft_gift_card','https://draft-gift-card.demom2.bsscommerce.com/','php8.2','/var/www/html/draft-gift-card','','','2025-05-06 10:14:36'),(373,'draft-guest-to-customer','draft_guest_to_customer','draft_guest_to_customer','https://draft-guest-to-customer.demom2.bsscommerce.com/','php8.3','/var/www/html/draft-guest-to-customer','','','2025-05-06 10:14:36'),(374,'draft-inventory-report','draft_inventory_report','draft_inventory_report','https://draft-inventory-report.demom2.bsscommerce.com/','php8.2','/var/www/html/draft-inventory-report','','','2025-05-06 10:14:36'),(375,'draft-layered-navigation','draft_layered_navigation','draft_layered_navigation','https://draft-layered-navigation.demom2.bsscommerce.com/','php8.2','/var/www/html/draft-layered-navigation','','','2025-05-06 10:14:36'),(376,'draft-reward-points','draft_reward_points','draft_reward_points','https://draft-reward-points.demom2.bsscommerce.com/','php8.2','/var/www/html/draft-reward-points','','','2025-05-06 10:14:36'),(377,'draft-customer-attribute','draft_customer_attribute','draft_customer_attribute','https://draft-customer-attribute.demom2.bsscommerce.com/','php8.3','/var/www/html/draft-customer-attribute','','','2025-05-06 10:14:36'),(380,'draft-ga4','draft_ga4','draft_ga4','https://draft-ga4.demom2.bsscommerce.com/','php8.2','/var/www/html/draft-ga4','','','2025-05-06 10:14:36'),(381,'draft-pre-order','draft_pre_order','draft_pre_order','https://draft-pre-order.demom2.bsscommerce.com/','php8.2','/var/www/html/draft-pre-order','','','2025-05-06 10:14:36'),(382,'draft-ajax-add-to-cart','draft_ajax_add_to_cart','draft_ajax_add_to_cart','https://draft-ajax-add-to-cart.demom2.bsscommerce.com/','php8.2','/var/www/html/draft-ajax-add-to-cart','','','2025-05-06 10:14:36'),(383,'draft-group-product-option','draft_group_product_option','draft_group_product_option','https://draft-group-product-option.demom2.bsscommerce.com/','php8.2','/var/www/html/draft-group-product-option','','','2025-05-06 10:14:36'),(384,'training-site1','training_site1','training_site1','https://training-site1.demom2.bsscommerce.com/','php8.3','/var/www/html/training-site1','','','2025-05-06 10:14:36'),(385,'training-site2','training_site2','training_site2','https://training-site2.demom2.bsscommerce.com/','php8.3','/var/www/html/training-site2','','','2025-05-06 10:14:36'),(386,'training-site3','training_site3','training_site3','https://training-site3.demom2.bsscommerce.com/','php8.3','/var/www/html/training-site3','','','2025-05-06 10:14:36'),(387,'training-site4','training_site4','training_site4','https://training-site4.demom2.bsscommerce.com/','php8.3','/var/www/html/training-site4','','','2025-05-06 10:14:36'),(393,'Company Account Nuno','company_account_nuno','company_account_nuno','https://company-account-nuno.demom2.bsscommerce.com/','php8.3','/var/www/html/company-account-nuno','SMTP branch master,FastOrder branch master','2.4.7-p1','2025-05-26 08:07:52');
/*!40000 ALTER TABLE `magento_demosite_demom2` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `magento_devsite_rdsm2`
--

DROP TABLE IF EXISTS `magento_devsite_rdsm2`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `magento_devsite_rdsm2` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `subdomain` text NOT NULL,
  `username` text NOT NULL,
  `magentoVersion` text NOT NULL,
  `pass` varchar(24) DEFAULT NULL,
  `nginxConfig` text,
  `createdAt` datetime DEFAULT NULL,
  `status` tinyint(4) DEFAULT '1',
  `modules` text,
  `latestBuild` int(11) DEFAULT '1',
  `userId` smallint(6) DEFAULT '1183',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=569 DEFAULT CHARSET=utf8mb4;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `magento_devsite_rdsm2`
--

LOCK TABLES `magento_devsite_rdsm2` WRITE;
/*!40000 ALTER TABLE `magento_devsite_rdsm2` DISABLE KEYS */;
INSERT INTO `magento_devsite_rdsm2` (`id`, `subdomain`, `username`, `magentoVersion`, `pass`, `nginxConfig`, `createdAt`, `status`, `modules`, `latestBuild`, `userId`) VALUES (568,'another-test-log','another_test_log','community-2.4.8','a9S2scyyFENz8Mfi','','2025-05-26 17:30:10',0,'',51,494);
/*!40000 ALTER TABLE `magento_devsite_rdsm2` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `magento_module`
--

DROP TABLE IF EXISTS `magento_module`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `magento_module` (
  `moduleId` int(11) NOT NULL AUTO_INCREMENT,
  `name` text COLLATE utf8mb4_unicode_ci NOT NULL COMMENT 'for search frontend',
  `composerName` text COLLATE utf8mb4_unicode_ci COMMENT 'for composer require',
  `repoName` text COLLATE utf8mb4_unicode_ci COMMENT 'get repo info',
  `additionConfig` text COLLATE utf8mb4_unicode_ci COMMENT 'command set config for 3rd extensions',
  `customRepo` text COLLATE utf8mb4_unicode_ci COMMENT '3rd module',
  `createdAt` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`moduleId`)
) ENGINE=InnoDB AUTO_INCREMENT=232 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `magento_module`
--

LOCK TABLES `magento_module` WRITE;
/*!40000 ALTER TABLE `magento_module` DISABLE KEYS */;
INSERT INTO `magento_module` (`moduleId`, `name`, `composerName`, `repoName`, `additionConfig`, `customRepo`, `createdAt`) VALUES (1,'_Multi Store View Pricing','bsscommerce/multi-store-pricing','package_m2_multiple-store-view-pricing-magento2',NULL,NULL,'2025-04-15 10:58:13'),(2,'_Seo Suite','bsscommerce/seo-suite','package_m2_magento2-seo-suite',NULL,NULL,'2025-04-15 10:58:13'),(3,'Add Multiple Products To Cart','bsscommerce/add-multiple-products','package_m2_magento2-add-multiple-products-to-cart',NULL,NULL,'2025-04-15 10:58:13'),(4,'Admin Action Log','bsscommerce/admin-action-log','package_m2_magento2-admin-action-log',NULL,NULL,'2025-04-15 10:58:13'),(5,'Admin Payment Method','bsscommerce/admin-payment-method','package_m2_magento2-admin-payment-trungtt',NULL,NULL,'2025-04-15 10:58:13'),(6,'Admin Preview','bsscommerce/adminpreview','package_m2_magento2-admin-preview',NULL,NULL,'2025-04-15 10:58:13'),(7,'Admin Products Grid With Category','bsscommerce/admin-products-grid-with-category','package_m2_magento2-admin-product-grid-with-category',NULL,NULL,'2025-04-15 10:58:13'),(8,'Admin Shipping Method','bsscommerce/admin-shipping-method','package_m2_magento-2-admin-shipping',NULL,NULL,'2025-04-15 10:58:13'),(9,'Advanced Review','bsscommerce/advanced-review','package_m2_advanced_review',NULL,NULL,'2025-04-15 10:58:13'),(10,'Ajax Cart','bsscommerce/ajaxcart','package_m2_ajax-add-to-cart-magento2',NULL,NULL,'2025-04-15 10:58:13'),(11,'Ajax Cart Graphql','bss/module-ajax-cart-graphql','package_m2_ajax-add-to-cart-graphql',NULL,NULL,'2025-04-15 10:58:13'),(12,'Also Bought Also Viewed','bsscommerce/customers-also-bought-also-viewed','package_m2_magento2-also-bought-view',NULL,NULL,'2025-04-15 10:58:13'),(13,'Auto Cancel Order','bsscommerce/auto-cancel-order','package_m2_magento2-auto-cancel-order',NULL,NULL,'2025-04-15 10:58:13'),(14,'Auto Invoice','bsscommerce/auto-invoice','package_m2_magento2-auto-invoice',NULL,NULL,'2025-04-15 10:58:13'),(15,'B2bRegistration','bsscommerce/b2b-registration','package_m2_magento2-b2b-registration',NULL,NULL,'2025-04-15 10:58:13'),(16,'B2bRegistration GraphQl','bsscommerce/b2b-registration-graph-ql','package_m2_b2b-registration-graphql',NULL,NULL,'2025-04-15 10:58:13'),(17,'Bundle Option Image','bsscommerce/bundle-option-image','package_m2_magento2-bundle-option-image',NULL,NULL,'2025-04-15 10:58:13'),(18,'Call For Price','bsscommerce/advancedhideprice','package_m2_magento2-call-for-price',NULL,NULL,'2025-04-15 10:58:13'),(19,'Call For Price GraphQl','bss/module-advanced-hide-price-graph-ql','package_m2_magento2-call-for-price-graphql',NULL,NULL,'2025-04-15 10:58:13'),(20,'Cart Add','bsscommerce/cart_add','package_m2_cartadd',NULL,NULL,'2025-04-15 10:58:13'),(21,'Catalog Permission','bsscommerce/catalog-permission','package_m2_magento2-catalog-permission',NULL,NULL,'2025-04-15 10:58:13'),(22,'Catalog Permission GraphQl','bsscommerce/catalog-permission-graphql','package_m2_magento2-catalog-permission-graphql',NULL,NULL,'2025-04-15 10:58:13'),(23,'Catalog Rule Per Store View','bsscommerce/catalog-rule-per-store-view','package_m2_magento2-catalog-price-rule-storeview',NULL,NULL,'2025-04-15 10:58:13'),(24,'ChatGPT','bsscommerce/chat-gpt','package_m2_chat-gpt',NULL,NULL,'2025-04-15 10:58:13'),(25,'Checkout Custom Field','bsscommerce/checkoutcustomfield','package_m2_magento2-checkout-custom-field',NULL,NULL,'2025-04-15 10:58:13'),(26,'Checkout Custom Field GraphQl','bsscommerce/module-checkout-custom-field-graph-ql','package_m2_magento2-checkout-custom-field-graphql',NULL,NULL,'2025-04-15 10:58:13'),(27,'Checkout Success Page','bsscommerce/checkout-success-page','package_m2_magento2-checkout-success-page',NULL,NULL,'2025-04-15 10:58:13'),(28,'Checkout With Display Currency','bsscommerce/checkout-with-display-currency','package_m2_magento2-checkout-display-currency',NULL,NULL,'2025-04-15 10:58:13'),(29,'Checkout With Display Currency GraphQl','bsscommerce/checkout-with-display-currency-graphql','package_m2_magento2-checkout-with-display-currency-graphql',NULL,NULL,'2025-04-15 10:58:13'),(30,'Company Account','bsscommerce/company-account','package_m2_company-account',NULL,NULL,'2025-04-15 10:58:13'),(31,'Company Account GraphQl','bsscommerce/company-account-graph-ql','package_m2_company-account-graph-ql',NULL,NULL,'2025-04-15 10:58:13'),(32,'Company Credit','bsscommerce/company-credit','package_m2_company-credit',NULL,NULL,'2025-04-15 10:58:13'),(33,'Configuable Product Grid Table View','bsscommerce/configuable-grid-view','package_m2_magento2-configurable-product-grid-table-view',NULL,NULL,'2025-04-15 10:58:13'),(34,'Configurable Matrix View','bsscommerce/configurable-product-matrix-view','package_m2_magento2-configurable-product-matrix-view',NULL,NULL,'2025-04-15 10:58:13'),(35,'Configurable Product Grid View GraphQl','bsscommerce/configurable-grid-view-graphql','package_m2_magento2-configurable-product-grid-table-graphql',NULL,NULL,'2025-04-15 10:58:13'),(36,'Configurable Product Wholesale Display','bsscommerce/configurable-product-wholesale-display','package_m2_magento2-configurable-product-wholesale-display',NULL,NULL,'2025-04-15 10:58:13'),(37,'Convert Image To Webp','bsscommerce/image-converter rosell-dk/webp-convert','package_magento2-convert-image-webp','',NULL,'2025-04-15 10:58:13'),(38,'Cookie Consent','bsscommerce/module-cookie-consent','package_m2_magento2-cookie-consent',NULL,NULL,'2025-04-15 10:58:13'),(39,'Cookie Notice','bsscommerce/cookie-notice','package_m2_magento2-eu-cookie-alert',NULL,NULL,'2025-04-15 10:58:13'),(40,'Core','bsscommerce/core','bss-core',NULL,NULL,'2025-04-15 10:58:13'),(41,'Custom Attribute Position','bsscommerce/custom-attribute-position','package_m2_magento2-custom-attribute-position',NULL,NULL,'2025-04-15 10:58:13'),(42,'Custom Option Absolute Price Quantity','bsscommerce/custom-option-absolute-price-quantity','package_m2_magento2-custom-option-absolute-price-quantity',NULL,NULL,'2025-04-15 10:58:13'),(43,'Custom Option Core','bsscommerce/custom-option-core','package_m2_custom_option_core',NULL,NULL,'2025-04-15 10:58:13'),(44,'Custom Option Image','bsscommerce/custom-option-image','package_m2_magento2-custom-option-image',NULL,NULL,'2025-04-15 10:58:13'),(45,'Custom Option Template','bsscommerce/custom-option-template','package_m2_magento2-custom-option-template',NULL,NULL,'2025-04-15 10:58:13'),(46,'Custom Order Number','bsscommerce/custom-order-number','package_m2_magento2-custom-order-number',NULL,NULL,'2025-04-15 10:58:13'),(47,'Custom Pricing','bsscommerce/custom-pricing','package_m2_custom-pricing',NULL,NULL,'2025-04-15 10:58:13'),(48,'Custom Pricing GraphQl','bsscommerce/custom-pricing-graph-ql','package_m2_custom-pricing-graphql',NULL,NULL,'2025-04-15 10:58:13'),(49,'Custom Product Attribute Export','bsscommerce/magento-2-custom-product-attribute-export-extension','package_m2_magento2-custom-product-attribute-export',NULL,NULL,'2025-04-15 10:58:13'),(50,'Custom Shipping Method','bsscommerce/custom-shipping-method','package_m2_m2-custom-shipping-method',NULL,NULL,'2025-04-15 10:58:13'),(51,'Customer Approval','bsscommerce/customer-approval','package_m2_magento2-customer-approval',NULL,NULL,'2025-04-15 10:58:13'),(52,'Customer Attributes','bsscommerce/customer-attributes','package_m2_magento2-customer-attribute',NULL,NULL,'2025-04-15 10:58:13'),(53,'Customer To SubUser','bsscommerce/customer-to-sub-user','package_m2_customer-to-subuser',NULL,NULL,'2025-04-15 10:58:13'),(54,'DeferJS','bsscommerce/defer-js','package_m2_magento2-defer-javascript',NULL,NULL,'2025-04-15 10:58:13'),(55,'Delete Order','bsscommerce/delete-order','package_m2_delete-order-magento2',NULL,NULL,'2025-04-15 10:58:13'),(56,'DemoNotices','bss/module-demonotices','package_m2_demo-notice-m2',NULL,NULL,'2025-04-15 10:58:13'),(57,'Dependent Custom Option','bsscommerce/dependent-custom-option','package_m2_magento2-dependent-custom-options',NULL,NULL,'2025-04-15 10:58:13'),(58,'Disable Compare','bsscommerce/disable-compare','package_m2_disablecompare',NULL,NULL,'2025-04-15 10:58:13'),(59,'Display Version Hyvva','bsscommerce/show-version-hyva-them','package_m2_show_version_hyva',NULL,NULL,'2025-04-15 10:58:13'),(60,'Duplicate Category','bsscommmerce/duplicate-category','package_m2_magento2-duplicate-category',NULL,NULL,'2025-04-15 10:58:13'),(61,'Duplicate Cms Page Block','bsscommerce/duplicate-cms-page-block','package_m2_magento2-duplicate-cms-page',NULL,NULL,'2025-04-15 10:58:13'),(62,'Dynamic Category','bsscommerce/dynamic-category','package_m2_magento2-dynamic-category',NULL,NULL,'2025-04-15 10:58:13'),(63,'Facebook Pixel','bsscommerce/facebook-pixel','package_m2_magento-2-facebook-pixel',NULL,NULL,'2025-04-15 10:58:13'),(64,'Faqs','bsscommerce/faqs','package_m2_magento2-faqs',NULL,NULL,'2025-04-15 10:58:13'),(65,'Faqs GraphQl','bsscommerce/faqs-graphql','package_m2_magento2-faqs-graphql',NULL,NULL,'2025-04-15 10:58:13'),(66,'FastOrder','bsscommerce/fast-order','package_m2_wholesale-fast-order-magento2',NULL,NULL,'2025-04-15 10:58:13'),(67,'Force Login','bsscommerce/force-login','package_m2_magento2-force-login',NULL,NULL,'2025-04-15 10:58:13'),(68,'FormkeyUpdate','bsscommerce/formkey-update','package_m2_formkeyupdate',NULL,NULL,'2025-04-15 10:58:13'),(69,'Free Shipping Bar','bsscommerce/free-shipping-bar','package_m2_magento2-free-shipping-bar',NULL,NULL,'2025-04-15 10:58:13'),(70,'Frequently Bought Together','bsscommerce/frequently-bought-together','package_m2_magento2-frequently-bought-together',NULL,NULL,'2025-04-15 10:58:13'),(71,'Frequently Bought Together GraphQl','bss/module-fbt-graph-ql','package_m2_magento2-frequently-bought-together-graph-ql',NULL,NULL,'2025-04-15 10:58:13'),(72,'Frontend Cancel Order','bsscommerce/cancel-order','package_m2_magento2-frontend-order-cancel',NULL,NULL,'2025-04-15 10:58:13'),(73,'GA4','bsscommerce/module-ga4','package_m2_magento2-ga4',NULL,NULL,'2025-04-15 10:58:13'),(74,'Images Gallery','bsscommerce/gallery','package_m2_image-gallery-magento2',NULL,NULL,'2025-04-15 10:58:13'),(75,'GeoIP Auto Switch Store','bsscommerce/geoip-auto-switch-store','package_m2_magento2-geoip-auto-switch-store',NULL,NULL,'2025-04-15 10:58:13'),(76,'Gift Card','bsscommerce/gift-card','package_m2_magento2-gift-card',NULL,NULL,'2025-04-15 10:58:13'),(77,'Gift Card GraphQl','bsscommerce/gift-card-graph-ql','package_m2_gift-card-graphql',NULL,NULL,'2025-04-15 10:58:13'),(78,'Grouped Product Option','bsscommerce/grouped-product-with-custom-option','package_m2_magento2-grouped-product-option',NULL,NULL,'2025-04-15 10:58:13'),(79,'Guest To Customer','bsscommerce/guest-to-customer','package_m2_magento2-guest-to-customer',NULL,NULL,'2025-04-15 10:58:13'),(80,'Hide Price','bsscommerce/hideprice','package_m2_magento2-hide-price',NULL,NULL,'2025-04-15 10:58:13'),(81,'Hide Price GraphQl','bsscommerce/hide-price-graphql','package_m2_magento2-hide-price-graphql',NULL,NULL,'2025-04-15 10:58:13'),(82,'Hyva Compat Add Multiple Product To Cart','hyva-themes/magento2-bsscommerce-add-multiple-products-to-cart','magento2-bsscommerce-add-multiple-products-to-cart',NULL,NULL,'2025-04-15 10:58:13'),(83,'Hyva Compat Ajax Add To Cart','hyva-themes/magento2-bsscommerce-ajaxcart','magento2-bsscommerce-ajaxcart',NULL,NULL,'2025-04-15 10:58:13'),(84,'Hyva Compat B2bRegistration','hyva-themes/magento2-bsscommerce-b2b-registration','magento2-bsscommerce-b2b-registration',NULL,NULL,'2025-04-15 10:58:13'),(85,'Hyvva Compat Base','bsscommerce/hyva-compat-base','hyva-compat-m2-base',NULL,NULL,'2025-04-15 10:58:13'),(86,'Hyva Compat BundleOptionImage','hyva-themes/magento2-bsscommerce-bundle-option-image','magento2-bsscommerce-bundle-option-image',NULL,NULL,'2025-04-15 10:58:13'),(87,'Hyva Compat CheckoutCustomField','hyva-themes/magento2-bsscommerce-checkoutcustomfield','magento2-bsscommerce-checkoutcustomfield',NULL,NULL,'2025-04-15 10:58:13'),(88,'Hyva Compat CompanyAccount','hyva-themes/magento2-bsscommerce-company-account','magento2-bsscommerce-company-account',NULL,NULL,'2025-04-15 10:58:13'),(89,'Hyva Compat CompanyCredit','hyva-themes/magento2-bsscommerce-company-credit','magento2-bsscommerce-company-credit',NULL,NULL,'2025-04-15 10:58:13'),(90,'Hyva Compat Configurable Wholesale Display','hyva-themes/magento2-bsscommerce-configurable-product-wholesale','magento2-bsscommerce-configurable-product-wholesale',NULL,NULL,'2025-04-15 10:58:13'),(91,'Hyva Compat Convert Webp','hyva-themes/magento2-bsscommerce-image-converter','magento2-bsscommerce-image-converter',NULL,NULL,'2025-04-15 10:58:13'),(92,'Hyva Compat Cookie Consent','hyva-themes/magento2-bsscommerce-cookie-consent','magento2-bsscommerce-cookie-consent',NULL,NULL,'2025-04-15 10:58:13'),(93,'Hyva Compat Custom Option Image','hyva-themes/magento2-bsscommerce-custom-option-image','magento2-bsscommerce-custom-option-image',NULL,NULL,'2025-04-15 10:58:13'),(94,'Hyva Compat CustomerAttributes','hyva-themes/magento2-bsscommerce-customer-attributes','magento2-bsscommerce-customer-attributes',NULL,NULL,'2025-04-15 10:58:13'),(95,'Hyva Compat Demo Notices','hyva-themes/magento2-bss-demonotices','magento2-bss-demonotices',NULL,NULL,'2025-04-15 10:58:13'),(96,'Hyva Compat FastOrder','hyva-themes/magento2-bsscommerce-fast-order','magento2-bsscommerce-fast-order',NULL,NULL,'2025-04-15 10:58:13'),(97,'Hyva Compat ForceLogin','hyva-themes/magento2-bsscommerce-force-login','magento2-bsscommerce-force-login',NULL,NULL,'2025-04-15 10:58:13'),(98,'Hyva Compat Frequently Bought Together','hyva-themes/magento2-bsscommerce-frequently-bought-together','magento2-bsscommerce-frequently-bought-together',NULL,NULL,'2025-04-15 10:58:13'),(99,'Hyva Compat GA4','hyva-themes/magento2-bsscommerce-ga4','magento2-bsscommerce-ga4',NULL,NULL,'2025-04-15 10:58:13'),(100,'Hyva Compat GeoIPAutoSwitchStore','hyva-themes/magento2-bsscommerce-geoip-auto-switch-store','magento2-bsscommerce-geoip-auto-switch-store',NULL,NULL,'2025-04-15 10:58:13'),(101,'Hyva Compat GroupedProductCustomOption','hyva-themes/magento2-bsscommerce-grouped-product-custom-option','magento2-bsscommerce-grouped-product-custom-option',NULL,NULL,'2025-04-15 10:58:13'),(102,'Hyva Compat HidePrice','hyva-themes/magento2-bsscommerce-hide-price','magento2-bsscommerce-hide-price',NULL,NULL,'2025-04-15 10:58:13'),(103,'Hyva Compat Infinite Scroll','hyva-themes/magento2-bsscommerce-infinite-scroll','magento2-bsscommerce-infinite-scroll',NULL,NULL,'2025-04-15 10:58:13'),(104,'Hyva Compat LayerNavigation','hyva-themes/magento2-bsscommerce-layered-navigation','magento2-bsscommerce-layered-navigation',NULL,NULL,'2025-04-15 10:58:13'),(105,'Hyva Compat M2 Request for Quote','hyva-themes/magento2-bsscommerce-quote-extension','magento2-bsscommerce-quote-extension',NULL,NULL,'2025-04-15 10:58:13'),(106,'Hyva Compat MegaMenu','hyva-themes/magento2-bsscommerce-mega-menu','magento2-bsscommerce-mega-menu',NULL,NULL,'2025-04-15 10:58:13'),(107,'Hyva Compat MultiWishlist','hyva-themes/magento2-bsscommerce-multiwishlist','magento2-bsscommerce-multiwishlist',NULL,NULL,'2025-04-15 10:58:13'),(108,'Hyva Compat Popup','hyva-themes/magento2-bsscommerce-popup','magento2-bsscommerce-popup',NULL,NULL,'2025-04-15 10:58:13'),(109,'Hyva Compat PreSelectShippingPayment','hyva-themes/magento2-bsscommerce-pre-select-shipping-payment','magento2-bsscommerce-pre-select-shipping-payment',NULL,NULL,'2025-04-15 10:58:13'),(110,'Hyva Compat ProductAttachment','hyva-themes/magento2-bsscommerce-product-attachment','magento2-bsscommerce-product-attachment',NULL,NULL,'2025-04-15 10:58:13'),(111,'Hyva Compat ProductLabel','hyva-themes/magento2-bsscommerce-product-label','magento2-bsscommerce-product-label',NULL,NULL,'2025-04-15 10:58:13'),(112,'Hyva Compat ProductStockAlert','hyva-themes/magento2-bsscommerce-product-stock-alert','magento2-bsscommerce-product-stock-alert',NULL,NULL,'2025-04-15 10:58:13'),(113,'Hyva Compat ProductTags','hyva-themes/magento2-bsscommerce-product-tags','magento2-bss-product-tags',NULL,NULL,'2025-04-15 10:58:13'),(114,'Hyva Compat PromotionBar','hyva-themes/magento2-bsscommerce-promotion-bar','magento2-bsscommerce-promotion-bar',NULL,NULL,'2025-04-15 10:58:13'),(115,'Hyva Compat ReorderProduct','hyva-themes/magento2-bss-reorder-product','magento2-bss-reorder-product',NULL,NULL,'2025-04-15 10:58:13'),(116,'Hyva Compat ReviewReminder','hyva-themes/magento2-bsscommerce-review-reminder','magento2-bsscommerce-review-reminder',NULL,NULL,'2025-04-15 10:58:13'),(117,'Hyva Compat RewardPoint','hyva-themes/magento2-bsscommerce-reward-point','magento2-bsscommerce-reward-point',NULL,NULL,'2025-04-15 10:58:13'),(118,'Hyva Compat SalesRep','hyva-themes/magento2-bsscommerce-sales-rep','magento2-bsscommerce-sales-rep',NULL,NULL,'2025-04-15 10:58:13'),(119,'Hyva Compat Simpledetail Configurable','hyva-themes/magento2-bsscommerce-simple-detail-configurable','magento2-bsscommerce-simple-detail-configurable',NULL,NULL,'2025-04-15 10:58:13'),(120,'Hyva Compat SocialLogin','hyva-themes/magento2-bsscommerce-sociallogin','magento2-bsscommerce-sociallogin',NULL,NULL,'2025-04-15 10:58:13'),(121,'Hyva Compat StoreCredit','hyva-themes/magento2-bsscommerce-store-credit','magento2-bsscommerce-store-credit',NULL,NULL,'2025-04-15 10:58:13'),(122,'Hyva Configuable Grid View','hyva-themes/magento2-bsscommerce-configuable-grid-view','magento2-bsscommerce-configuable-grid-view',NULL,NULL,'2025-04-15 10:58:13'),(123,'Hyva Dependent Custom Option','hyva-themes/magento2-bsscommerce-dependent-custom-option','magento2-bsscommerce-dependent-custom-option',NULL,NULL,'2025-04-15 10:58:13'),(124,'Import Export Categories','bsscommerce/categories-import-export','package_m2_magento2-import-export-categories',NULL,NULL,'2025-04-15 10:58:13'),(125,'Import Export Cms Page ','bsscommerce/cms-page-import-export','package_m2_magento2-import-export-cms-page',NULL,NULL,'2025-04-15 10:58:13'),(126,'Import Export Core','bsscommerce/import-export-core','package_m2_import-export-core',NULL,NULL,'2025-04-15 10:58:13'),(127,'Import Export Newsletter','bsscommerce/newsletter-import-export','package_m2_magento2-import-export-newslette',NULL,NULL,'2025-04-15 10:58:13'),(128,'Import Export Order','bsscommerce/order-import-export','package_m2_magento2-import-export-order',NULL,NULL,'2025-04-15 10:58:13'),(129,'Import Export Product Attributes','bsscommerce/product-attributes-import-export','package_m2_magento2-import-export-product-attributes',NULL,NULL,'2025-04-15 10:58:13'),(130,'Import Export Reviews','bsscommerce/reviews-import','package_m2_magento2-import-export-reviews',NULL,NULL,'2025-04-15 10:58:13'),(131,'Import Export UrlRewrite','bsscommerce/url-rewrite-import-export','package_m2_magento2-import-export-url-rewrites',NULL,NULL,'2025-04-15 10:58:13'),(132,'Import Export WishlistItem','bsscommerce/wishlist-item-import-export','package_m2_magento2-import-export-wishlish-item',NULL,NULL,'2025-04-15 10:58:13'),(133,'Improved Product Sorting','bsscommerce/improved-product-sorting','package_m2_magento2-improved-product-sorting',NULL,NULL,'2025-04-15 10:58:13'),(134,'Infinite Scroll','bsscommerce/infinite-scroll','package_m2_infinite-scroll-magento2',NULL,NULL,'2025-04-15 10:58:13'),(135,'Inventory Report','bsscommerce/inventory-report','package_m2_magento2-inventory-report',NULL,NULL,'2025-04-15 10:58:13'),(136,'Layer Navigation','bsscommerce/layered-navigation','package_m2_magento2-seo-layered-navigation',NULL,NULL,'2025-04-15 10:58:13'),(137,'Lazy Image Loader','bss/lazy-image-loader','package_m2_lazy-image-loader-magento2',NULL,NULL,'2025-04-15 10:58:13'),(138,'Limit Order Qty for Customer Group','bsscommerce/limit-order-qty-for-c-g','package_m2_limitqtyorderpercg',NULL,NULL,'2025-04-15 10:58:13'),(139,'Limit cart qty','bsscommerce/limit-cart-qty','package_m2_magento2-limit-cart-quantity',NULL,NULL,'2025-04-15 10:58:13'),(140,'Login As Customer','bsscommerce/login-as-customer','package_m2_magento2-login-as-customer',NULL,NULL,'2025-04-15 10:58:13'),(141,'Maintenance','bsscommerce/maintenance-page','package_m2_magento-2-maintenance-page',NULL,NULL,'2025-04-15 10:58:13'),(142,'Mega Menu','bsscommerce/mega-menu','package_m2_magento2-mega-menu',NULL,NULL,'2025-04-15 10:58:13'),(143,'Min Max Amount Order Per Cate','bsscommerce/module-minmaxqtyorderpercate','package_m2_magento2-min-max-order-amount-category',NULL,NULL,'2025-04-15 10:58:13'),(144,'Min Max Qty Order Per Cate','bsscommerce/module-minmaxqtyorderpercate','package_m2_magento2-min-max-order-quantity-category',NULL,NULL,'2025-04-15 10:58:13'),(145,'Min Qty Configurable Product','bsscommerce/min-qty-configurable-product','package_m2_magento2-minimum-qty-configurable-product',NULL,NULL,'2025-04-15 10:58:13'),(146,'Minimum Order Amount For Customer Group','bss/orderamount','package_m2_min-order-amount-customer-group-magento2',NULL,NULL,'2025-04-15 10:58:13'),(147,'Multi Store View Pricing Api','bsscommerce/multi-store-pricing-api','package_m2_store-view-pricing-api',NULL,NULL,'2025-04-15 10:58:13'),(148,'Multi Store View Pricing GraphQl','bsscommerce/multi-store-pricing-graph-ql','package_m2_store-view-pricing-api-graphql',NULL,NULL,'2025-04-15 10:58:13'),(149,'MultiWishlist','bsscommerce/multiwishlist','package_m2_magento2-multiwishlist',NULL,NULL,'2025-04-15 10:58:13'),(150,'One Step Checkout','bsscommerce/module-one-step-checkout','package_m2_magento2-one-step-checkout',NULL,NULL,'2025-04-15 10:58:13'),(151,'Order Delivery Date','bsscommerce/order-delivery-date','package_m2_magento2-order-delivery-date',NULL,NULL,'2025-04-15 10:58:13'),(152,'Order Delivery Date Api','bsscommerce/order-delivery-date-api','package_m2_magento2-order-delivery-date-api',NULL,NULL,'2025-04-15 10:58:13'),(153,'Order Delivery Date GraphQl','bsscommerce/order-delivery-date-graphql','package_m2_magento2-order-delivery-date-graphql',NULL,NULL,'2025-04-15 10:58:13'),(154,'Order Details','bsscommerce/order-details-success-page','package_m2_order-details-on-success-page',NULL,NULL,'2025-04-15 10:58:13'),(155,'Order Restriction','bsscommerce/order-restriction','package_m2_order-restriction',NULL,NULL,'2025-04-15 10:58:13'),(156,'Popup','bsscommerce/popup','package_m2_magento2-popup',NULL,NULL,'2025-04-15 10:58:13'),(157,'Popup GraphQl','bss/module-popup-graph-ql','package_m2_magento2-popup-graph-ql',NULL,NULL,'2025-04-15 10:58:13'),(158,'Pre Order','bsscommerce/pre-order','package_m2_magento2-pre-order',NULL,NULL,'2025-04-15 10:58:13'),(159,'Pre Order GraphQl','bsscommerce/pre-order-graphql','package_m2_magento2-pre-order-graphql',NULL,NULL,'2025-04-15 10:58:13'),(160,'Pre Select Shipping Payment','bsscommerce/pre-select-shipping-payment','package_m2_preselectshippingpayment',NULL,NULL,'2025-04-15 10:58:13'),(161,'Previous Next Product','bsscommerce/previous-next-product','package_m2_magento2-previous-next-product',NULL,NULL,'2025-04-15 10:58:13'),(162,'Product Attachment','bsscommerce/product-attachment','package_m2_magento2-product-attachment',NULL,NULL,'2025-04-15 10:58:13'),(163,'Product Attachment GraphQl','bsscommerce/product-attachment-graphql',' package_m2_magento2-product-attachment-graphql',NULL,NULL,'2025-04-15 10:58:13'),(164,'Product Custom Tabs','bsscommerce/product-custom-tabs','package_m2_magento2-product-custom-tabs',NULL,NULL,'2025-04-15 10:58:13'),(165,'Product Custom Tabs GraphQl','bsscommerce/product-custom-tabs-graph-ql','package_m2_magento2-product-custom-tabs-graphql',NULL,NULL,'2025-04-15 10:58:13'),(166,'Product Grid Inline Editor','bsscommerce/product-grid-inline-editor','package_m2_m2_product_grid_inline_editor',NULL,NULL,'2025-04-15 10:58:13'),(167,'Product ImagesBy Customer','bsscommerce/product-images-by-customer','package_m2_magento2-product-image-customer',NULL,NULL,'2025-04-15 10:58:13'),(168,'Product Label','bsscommerce/product-label','package_m2_magento2-product-label-khoi',NULL,NULL,'2025-04-15 10:58:13'),(169,'Product Label GraphQl','bsscommerce/product-label-graphql','package_m2_magento2-product-label-graphql',NULL,NULL,'2025-04-15 10:58:13'),(170,'Product Questions','bsscommerce/product-questions','package_m2_magento2-product-questions',NULL,NULL,'2025-04-15 10:58:13'),(171,'Product Stock Alert','bsscommerce/product-stock-alert','package_m2_magento2-stock-notification',NULL,NULL,'2025-04-15 10:58:13'),(172,'Product Stock Alert Api','bsscommerce/product-stock-alert-api','package_m2_magento2-stock-notification-api',NULL,NULL,'2025-04-15 10:58:13'),(173,'Product Stock Alert GraphQl','bsscommerce/product-stock-alert-graph-ql','package_m2_magento2-stock-notification-graphql',NULL,NULL,'2025-04-15 10:58:13'),(174,'Product Tags','bss/module-product-tags','package_m2_magento-2-product-tags',NULL,NULL,'2025-04-15 10:58:13'),(175,'Products Widget Slider','bsscommerce/products-widget-slider','package_m2_magento2-products-widget-slider',NULL,NULL,'2025-04-15 10:58:13'),(176,'Promotion Bar','bsscommerce/promotion-bar','package_m2_magento2-promotion-bar',NULL,NULL,'2025-04-15 10:58:13'),(177,'Push Notification','bsscommerce/push-notification','package_m2_magento2-push-notification',NULL,NULL,'2025-04-15 10:58:13'),(178,'Quantity Dropdown','bsscommerce/quantity-dropdown','package_m2_magento2-quantity-dropdown',NULL,NULL,'2025-04-15 10:58:13'),(179,'Quickview','bsscommerce/quick-view','package_m2_magento2-quick-view',NULL,NULL,'2025-04-15 10:58:13'),(180,'Quote Extension','bsscommerce/quote-extension','package_m2_magento2-request-to-quote',NULL,NULL,'2025-04-15 10:58:13'),(181,'Refund Request','bsscommerce/refund-request','package_m2_magento2-refund-request-by-customer-minh',NULL,NULL,'2025-04-15 10:58:13'),(182,'Reindex','bsscommerce/reindex-data','package_m2_magento2-admin-reindex',NULL,NULL,'2025-04-15 10:58:13'),(183,'Reorder Product List','bsscommerce/reorder-product','package_m2_magento2-reorder-products-list',NULL,NULL,'2025-04-15 10:58:13'),(184,'Reorder Product List GraphQl','bsscommerce/reorder-product-list-graphql','package-m2-reoder-product-list-graphql',NULL,NULL,'2025-04-15 10:58:13'),(185,'Review Reminder','bsscommerce/review-reminder','package_m2_magento2-review-reminder',NULL,NULL,'2025-04-15 10:58:13'),(186,'Reward Point','bsscommerce/reward-point','package_m2_magento2-reward-point',NULL,NULL,'2025-04-15 10:58:13'),(187,'Reward Point GraphQl','bss/reward-point-graph-ql','package_m2_reward-point-graphql',NULL,NULL,'2025-04-15 10:58:13'),(188,'SMTP',NULL,NULL,'php -f bin/magento module:enable --clear-static-content MagePal_GmailSmtpApp && php bin/magento config:set system/gmailsmtpapp/username magento.xtest2@gmail.com && php bin/magento config:set system/gmailsmtpapp/password zhvqrhnbogcnylun && php bin/magento config:set system/gmailsmtpapp/active 1','magepal/magento2-gmailsmtpapp','2025-04-15 10:58:13'),(189,'Sales Rep','bsscommerce/sales-rep','package_m2_sales-rep',NULL,NULL,'2025-04-15 10:58:13'),(190,'Seo Canonical Tag','bsscommerce/seo-canonicaltag','package_m2_seo_canonicaltag',NULL,NULL,'2025-04-15 10:58:13'),(191,'Seo Core','bsscommerce/seo-core','package_m2_seo-core',NULL,NULL,'2025-04-15 10:58:13'),(192,'Seo HtmlSiteMap','bsscommerce/html-sitemap','package_m2_seo_htmlsitemap',NULL,NULL,'2025-04-15 10:58:13'),(193,'Seo Meta Tag Template','bsscommerce/meta-tag-manager','package_m2_seo_metatagmanager',NULL,NULL,'2025-04-15 10:58:13'),(194,'Seo RichSnippets','bsscommerce/rich-snippets','package_m2_seo_richsnippets',NULL,NULL,'2025-04-15 10:58:13'),(195,'Seo XmlSiteMap','bsscommerce/google-xml-sitemap','package_m2_seo_xmlsitemap',NULL,NULL,'2025-04-15 10:58:13'),(196,'Shipping Payment Method per Customer Group','bsscommerce/payment-shipping','package_m2_magento2-shipping-payment-customer-group',NULL,NULL,'2025-04-15 10:58:13'),(197,'Shopping CartRule Per Store View','bsscommerce/shopping-cart-rule-per-store-view','package_m2_magento2-shopping-cart-storeview',NULL,NULL,'2025-04-15 10:58:13'),(198,'Simple Detail Grouped Product','bsscommerce/simple-detail-grouped-product','package_m2_magento2-simple-details-group-product',NULL,NULL,'2025-04-15 10:58:13'),(199,'Simple detail configurable product','bsscommerce/simple-detail-configurable','package_m2_magento2-simple-details-configurable-product',NULL,NULL,'2025-04-15 10:58:13'),(200,'Simpledetail configurable GraphQl','bsscommerce/simple-detail-configurable-graph-ql','package_m2_magento2-simple-details-configurable-pro-graphql',NULL,NULL,'2025-04-15 10:58:13'),(201,'Size Chart','bsscommerce/size-chart','package_m2_magento2-size-chart',NULL,NULL,'2025-04-15 10:58:13'),(202,'SizeChart GraphQl','bsscommerce/size-chart-graph-ql','package_m2_magento2-size-chart-graphql',NULL,NULL,'2025-04-15 10:58:13'),(203,'Social Login','bsscommerce/module-sociallogin','package_m2_magento2-ajax-social-login',NULL,NULL,'2025-04-15 10:58:13'),(204,'Store Credit','bsscommerce/store-credit','package_m2_magento2-store-credit',NULL,NULL,'2025-04-15 10:58:13'),(205,'Store view Flags','bsscommerce/store-view-flags','package_m2_magento-2-storeview-flag',NULL,NULL,'2025-04-15 10:58:13'),(206,'Tax Per Store View','bsscommerce/tax-per-store-view','package_m2_magento2-tax-per-store-view',NULL,NULL,'2025-04-15 10:58:13'),(207,'InstagramFeed','bsscommerce/instagram-feed','package_m2_magento2-instagram-feed',NULL,NULL,'2025-04-15 10:58:13'),(208,'B2b Basic Package','bsscommerce/b2b-basic-package','package_m2_b2b-basic-package',NULL,NULL,'2025-04-15 10:58:13'),(209,'B2b Premium Package','bsscommerce/premium-wholesale-package','package_m2_b2b-premium-wholesale-package',NULL,NULL,'2025-04-15 10:58:13'),(210,'Advanced Custom Option','bsscommerce/advanced-custom-option','bsscommerceadvanced-custom-option',NULL,NULL,'2025-04-15 10:58:13'),(211,'B2b HyvaBasic Package','bsscommerce/hyva-b2b-basic-compatible-package','hyva-b2b-basic-compatible-package',NULL,NULL,'2025-04-15 10:58:13'),(212,'B2b HyvaPro Package','bsscommerce/hyva-b2b-pro-compatible-package','hyva-b2b-pro-compatible-package',NULL,NULL,'2025-04-15 10:58:13'),(213,'B2b HyvaPremium Package','bsscommerce/hyva-b2b-premium-compatible-package','hyva-b2b-premium-compatible-package',NULL,NULL,'2025-04-15 10:58:13'),(214,'Hyva Compat Advanced Hide Price','hyva-themes/magento2-bsscommerce-advanced-hide-price','magento2-bsscommerce-advanced-hide-price',NULL,NULL,'2025-04-22 02:23:56'),(215,'Hyva Compat Breadrumbs','hyva-themes/magento2-bsscommerce-breadcrumbs','magento2-bsscommerce-breadcrumbs',NULL,NULL,'2025-04-22 02:24:39'),(216,'Hyva Compat Order Detail Success Page','hyva-themes/magento2-bsscommerce-checkout-success-page','magento2-bsscommerce-checkout-success-page',NULL,NULL,'2025-04-22 02:24:54'),(217,'Hyva Compat Cookie Notice','hyva-themes/magento2-bsscommerce-cookie-notice','magento2-bsscommerce-cookie-notice',NULL,NULL,'2025-04-22 02:25:14'),(218,'Hyva Compat Custom Option Absolute Price Qty','hyva-themes/magento2-bsscommerce-custom-option-absolute-price-quantity','magento2-bsscommerce-custom-option-absolute-price-quantity',NULL,NULL,'2025-04-22 02:25:43'),(219,'Hyva Compat Custom Option Template','hyva-themes/magento2-bsscommerce-custom-option-template','magento2-bsscommerce-custom-option-template',NULL,NULL,'2025-04-22 02:26:12'),(220,'Hyva Compat Free Shipping Bar','hyva-themes/magento2-bsscommerce-free-shipping-bar','magento2-bsscommerce-free-shipping-bar',NULL,NULL,'2025-04-22 02:31:43'),(221,'Hyva Compat Image Gallery','hyva-themes/magento2-bsscommerce-gallery','magento2-bsscommerce-gallery',NULL,NULL,'2025-04-22 02:31:43'),(222,'Hyva Compat Guest To Customer','hyva-themes/magento2-bsscommerce-guest-to-customer','magento2-bsscommerce-guest-to-customer',NULL,NULL,'2025-04-22 02:31:43'),(223,'Hyva Compat Html Site Map','hyva-themes/magento2-bsscommerce-html-site-map','magento2-bsscommerce-html-site-map',NULL,NULL,'2025-04-22 02:31:43'),(224,'Hyva Compat Instagram Feed','hyva-themes/magento2-bsscommerce-instagram-feed','magento2-bsscommerce-instagram-feed',NULL,NULL,'2025-04-22 02:31:43'),(225,'Hyva Compat Pre Order','hyva-themes/magento2-bsscommerce-pre-order','magento2-bsscommerce-pre-order',NULL,NULL,'2025-04-22 02:31:43'),(226,'Hyva Compat Product Images By Customer','hyva-themes/magento2-bsscommerce-product-images-by-customer','magento2-bsscommerce-product-images-by-customer',NULL,NULL,'2025-04-22 02:31:43'),(227,'Hyva Compat Product Questions','hyva-themes/magento2-bsscommerce-product-questions','magento2-bsscommerce-product-questions',NULL,NULL,'2025-04-22 02:31:43'),(228,'Hyva Compat Quick View','hyva-themes/magento2-bsscommerce-quickview','magento2-bsscommerce-quickview',NULL,NULL,'2025-04-22 02:31:43'),(229,'Hyva Compat Rich Snippets','hyva-themes/magento2-bsscommerce-rich-snippets','magento2-bsscommerce-rich-snippets',NULL,NULL,'2025-04-22 02:31:43'),(230,'Hyva Compat Seo Toolbar','hyva-themes/magento2-bsscommerce-seo-toolbar','magento2-bsscommerce-seo-toolbar',NULL,NULL,'2025-04-22 02:31:43'),(231,'Hyva Compat Size Chart','hyva-themes/magento2-bsscommerce-size-chart','magento2-bsscommerce-size-chart',NULL,NULL,'2025-04-22 02:31:43');
/*!40000 ALTER TABLE `magento_module` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `magento_version`
--

DROP TABLE IF EXISTS `magento_version`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `magento_version` (
  `versionId` tinyint(4) NOT NULL AUTO_INCREMENT,
  `versionName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `type` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'dev',
  `createdAt` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`versionId`)
) ENGINE=InnoDB AUTO_INCREMENT=21 DEFAULT CHARSET=utf8mb4;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `magento_version`
--

LOCK TABLES `magento_version` WRITE;
/*!40000 ALTER TABLE `magento_version` DISABLE KEYS */;
INSERT INTO `magento_version` (`versionId`, `versionName`, `fileName`, `type`, `createdAt`) VALUES (1,'2.4.8 Community Edition','community-2.4.8_sample_data.zip','dev','2025-04-26 06:53:22'),(2,'2.4.7-p1 Community Edition','community-2.4.7-p1_sample_data.zip','dev','2025-04-26 06:53:22'),(3,'2.4.6-p9 Community Edition','community-2.4.6-p9_sample_data.zip','dev','2025-04-26 06:53:22'),(4,'2.4.6-p1 Community Edition','community-2.4.6-p1_sample_data.zip','dev','2025-04-26 06:53:22'),(5,'2.4.5-p3 Community Edition','community-2.4.5-p3_sample_data.zip','dev','2025-04-26 06:53:22'),(6,'2.4.4-p9 Community Edition','community-2.4.4-p9_sample_data.zip','dev','2025-04-26 06:53:22'),(7,'2.4.3-p1 Community Edition','community-2.4.3-p1_sample_data.zip','dev','2025-04-26 06:53:22'),(8,'2.4.2-p2 Community Edition','community-2.4.2-p2_sample_data.zip','dev','2025-04-26 06:53:22'),(9,'2.4.1-p1 Community Edition','community-2.4.1-p1_sample_data.zip','dev','2025-04-26 06:53:22'),(10,'2.3.7-p4 Community Edition','community-2.3.7-p4_sample_data.zip','dev','2025-04-26 06:53:22'),(11,'2.3.5-p2 Community Edition','community-2.3.5-p2_sample_data.zip','dev','2025-04-26 06:53:22'),(12,'2.3.3-p1 Community Edition','community-2.3.3-p1_sample_data.zip','dev','2025-04-26 06:53:22'),(13,'2.4.7-p3 Enterprise Edition','enterprise-2.4.7-p3_sample_data.zip','dev','2025-04-26 06:53:22'),(14,'2.4.6 Enterprise Edition','enterprise-2.4.6_sample_data.zip','dev','2025-04-26 06:53:22'),(15,'2.4.5 Enterprise Edition','enterprise-2.4.5_sample_data.zip','dev','2025-04-26 06:53:22'),(16,'2.4.4 Enterprise Edition','enterprise-2.4.4_sample_data.zip','dev','2025-04-26 06:53:22'),(17,'2.4.3-p2 Enterprise Edition','enterprise-2.4.3-p2_sample_data.zip','dev','2025-04-26 06:53:22'),(18,'2.4.7-p1 Community Edition','v2.4.7-p1_sample_data.zip','demo','2025-05-07 02:42:37'),(19,'2.4.6-p1 Community Edition','v2.4.6-p1_sample_data.zip','demo','2025-05-07 02:42:48'),(20,'2.4.5-p3 Community Edition','v2.4.5-p3_sample_data.zip','demo','2025-05-07 02:43:03');
/*!40000 ALTER TABLE `magento_version` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `menu`
--

DROP TABLE IF EXISTS `menu`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `menu` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `expire` tinyint(1) NOT NULL,
  `menu` json NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `menu`
--

LOCK TABLES `menu` WRITE;
/*!40000 ALTER TABLE `menu` DISABLE KEYS */;
/*!40000 ALTER TABLE `menu` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `options`
--

DROP TABLE IF EXISTS `options`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `options` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `value` varchar(250) COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `options`
--

LOCK TABLES `options` WRITE;
/*!40000 ALTER TABLE `options` DISABLE KEYS */;
/*!40000 ALTER TABLE `options` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `order`
--

DROP TABLE IF EXISTS `order`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `order` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `memberId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `dishes` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `order`
--

LOCK TABLES `order` WRITE;
/*!40000 ALTER TABLE `order` DISABLE KEYS */;
/*!40000 ALTER TABLE `order` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `permission`
--

DROP TABLE IF EXISTS `permission`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `permission` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `title` varchar(75) NOT NULL,
  `slug` varchar(100) NOT NULL,
  `description` tinytext,
  `active` tinyint(1) NOT NULL DEFAULT '0',
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime DEFAULT NULL,
  `content` text,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_slug` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `permission`
--

LOCK TABLES `permission` WRITE;
/*!40000 ALTER TABLE `permission` DISABLE KEYS */;
/*!40000 ALTER TABLE `permission` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `project`
--

DROP TABLE IF EXISTS `project`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `project` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `code` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `gid` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `url` varchar(250) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `sub` tinyint(1) DEFAULT '0',
  PRIMARY KEY (`id`),
  UNIQUE KEY `code` (`code`),
  KEY `sub` (`sub`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `project`
--

LOCK TABLES `project` WRITE;
/*!40000 ALTER TABLE `project` DISABLE KEYS */;
/*!40000 ALTER TABLE `project` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `role`
--

DROP TABLE IF EXISTS `role`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `role` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `title` varchar(75) NOT NULL,
  `slug` varchar(100) NOT NULL,
  `description` tinytext,
  `active` tinyint(1) NOT NULL DEFAULT '0',
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime DEFAULT NULL,
  `content` text,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_slug` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `role`
--

LOCK TABLES `role` WRITE;
/*!40000 ALTER TABLE `role` DISABLE KEYS */;
/*!40000 ALTER TABLE `role` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `role_permission`
--

DROP TABLE IF EXISTS `role_permission`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `role_permission` (
  `roleId` bigint(20) NOT NULL,
  `permissionId` bigint(20) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime DEFAULT NULL,
  PRIMARY KEY (`roleId`,`permissionId`),
  KEY `idx_rp_role` (`roleId`),
  KEY `idx_rp_permission` (`permissionId`),
  CONSTRAINT `fk_rp_permission` FOREIGN KEY (`permissionId`) REFERENCES `permission` (`id`),
  CONSTRAINT `fk_rp_role` FOREIGN KEY (`roleId`) REFERENCES `role` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `role_permission`
--

LOCK TABLES `role_permission` WRITE;
/*!40000 ALTER TABLE `role_permission` DISABLE KEYS */;
/*!40000 ALTER TABLE `role_permission` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `skype_user`
--

DROP TABLE IF EXISTS `skype_user`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `skype_user` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `skypeId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `skype_user_skypeId_key` (`skypeId`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `skype_user`
--

LOCK TABLES `skype_user` WRITE;
/*!40000 ALTER TABLE `skype_user` DISABLE KEYS */;
/*!40000 ALTER TABLE `skype_user` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tag`
--

DROP TABLE IF EXISTS `tag`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `tag` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `parentTag` int(11) DEFAULT NULL,
  `tagName` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tag`
--

LOCK TABLES `tag` WRITE;
/*!40000 ALTER TABLE `tag` DISABLE KEYS */;
/*!40000 ALTER TABLE `tag` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `transaction`
--

DROP TABLE IF EXISTS `transaction`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `transaction` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `memberId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `amount` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `transaction`
--

LOCK TABLES `transaction` WRITE;
/*!40000 ALTER TABLE `transaction` DISABLE KEYS */;
/*!40000 ALTER TABLE `transaction` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user`
--

DROP TABLE IF EXISTS `user`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `user` (
  `Id` int(11) NOT NULL AUTO_INCREMENT,
  `fullName` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `roleId` tinyint(4) DEFAULT '1',
  `positionId` tinyint(4) DEFAULT '1',
  `status` tinyint(4) DEFAULT '0',
  `createdAt` datetime DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` datetime DEFAULT NULL,
  PRIMARY KEY (`Id`),
  UNIQUE KEY `user_email_key` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=2234 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user`
--

LOCK TABLES `user` WRITE;
/*!40000 ALTER TABLE `user` DISABLE KEYS */;
INSERT INTO `user` (`Id`, `fullName`, `email`, `password`, `roleId`, `positionId`, `status`, `createdAt`, `updatedAt`) VALUES (83,'Nguyễn Tú Chi','chint@bsscommerce.com','$2b$10$gHGPVxUa6/bhJQ0YB22hye8ICN5LBhIiROFQlTE7BIK.4NVX9i9oe',1,1,1,'2025-05-26 01:58:50',NULL),(310,'Phạm Hải Lưu','luuph@bsscommerce.com','$2b$10$uccleXN97DDXmNzTA8QEU.4iLy1z3DUJXLn25R/Qm0ptwhzuCbb/6',1,1,1,'2025-05-26 02:00:09',NULL),(338,'Ngô Thị Bá Thành','thanhntb@bsscommerce.com','$2b$10$rSZp8D7ZW/RvCwF4CT9t/exuc4TBOv9j2c3VKVq60/6B0r0IHjvSi',1,1,1,'2025-05-26 01:58:02',NULL),(354,'Trần Văn Kiên','kientv@bsscommerce.com','$2b$10$1RL5QgUQ7ODzSTcjHJE6d.5r1k6cV8ayqKODfA7K2fw9lTzWHnbea',1,1,1,'2025-05-26 02:01:11',NULL),(442,'Nguyễn Linh Trang','trangnl@bsscommerce.com','$2b$10$.FEFnWKTruPpApAHCu18HOmiVcyOqTfoq4sgRWRdRHmZ4o0fDH8ZW',1,1,1,'2025-05-26 01:59:30',NULL),(494,'Đinh Văn Quang','quangdv@bsscommerce.com','$2b$10$HN5mxpJl0IF6rdSCEHMPXuBosx6trWOo2zIuVAMIMp3KxTEz0nD8q',1,1,1,'2025-05-21 19:26:39',NULL),(643,'Nguyễn Đức Huy','huynd@bsscommerce.com','$2b$10$bgLo8e3Pld5iFmVQat2AHOGGb300c5jvPtcpHQI0pLM3uMMGU5i9S',1,1,1,'2025-05-14 04:10:20',NULL),(778,'Hoàng Văn Đức','duchv@bsscommerce.com','$2b$10$20AkYqX6TNCrabFQ1dTzq.6vUn185VWjgGUHqpwtgHWkHIj.Y3ym.',1,1,1,'2025-05-26 04:02:41',NULL),(1227,'Trần Minh Châu','chautm@bsscommerce.com','$2b$10$GUFhc6BYdPfC1rCPahO6QOWptKOc8.M3aFHJZs7F7/rpLJKZUvot6',1,1,1,'2025-05-26 04:01:22',NULL),(1288,'Đỗ Thị Huệ','huedt@bsscommerce.com','$2b$10$8d56/X9caWpqYO/Z0iNieuhmaEjNkzFfW7XwliNfBJUsZMnn7zSfK',1,1,1,'2025-05-26 02:00:40',NULL),(1305,'Lê Mai Linh','linhlm@bsscommerce.com','$2b$10$j/qzkP4FVG0Dgo6teWeWCOlUJPO0WFT3VO0wp3YLitM0U1W4uzpXW',1,1,1,'2025-05-26 04:05:39',NULL),(1306,'Phạm Thế Bảo','baopt@bsscommerce.com','$2b$10$kR0.ILV1Z2bLL6TvxcThlu7lZZoZjhQHbgdxKi70BTIB.1OTfZeMu',1,1,1,'2025-05-26 04:01:57',NULL);
/*!40000 ALTER TABLE `user` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user_position`
--

DROP TABLE IF EXISTS `user_position`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `user_position` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `code` varchar(100) CHARACTER SET utf8 COLLATE utf8_unicode_ci NOT NULL,
  `name` varchar(255) CHARACTER SET utf8 COLLATE utf8_unicode_ci NOT NULL,
  `status` smallint(6) DEFAULT '1',
  `created_at` varchar(20) DEFAULT NULL,
  `updated_at` varchar(20) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `code` (`code`),
  KEY `status` (`status`)
) ENGINE=InnoDB AUTO_INCREMENT=62 DEFAULT CHARSET=utf8mb4;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user_position`
--

LOCK TABLES `user_position` WRITE;
/*!40000 ALTER TABLE `user_position` DISABLE KEYS */;
INSERT INTO `user_position` (`id`, `code`, `name`, `status`, `created_at`, `updated_at`) VALUES (1,'Project Manager ','Project Manager ',1,NULL,'1580963855'),(2,'Content Marketing','Content Marketing',1,NULL,'1589170503'),(3,'Developer','Developer',1,NULL,'1598341125'),(4,'Internship Developer','Internship Developer',1,NULL,'1598343393'),(5,'SEO','SEO',1,NULL,'1589170529'),(6,'Tester','Tester',1,NULL,NULL),(7,'Training Coordinator','Training Coordinator',1,NULL,NULL),(8,'Marketing Intern','Marketing Intern',1,NULL,'1629855402'),(9,'Support Manager','Support Manager',1,NULL,'1580963929'),(10,'Customer Support Executive','Customer Support Executive',1,NULL,NULL),(11,'Data Assistant','Data Assistant',1,NULL,NULL),(12,'Data Analyst','Data Analyst',1,NULL,'1633062310'),(13,'Project Management Assistant','Project Management Assistant',1,'1560486815','1688373664'),(14,'Division Manager','Division Manager',1,'1564572403','1580963873'),(15,'Test Leader','Test Leader',1,'1571188277','1571188291'),(16,'Sale Executive','Sale Executive',1,'1578020778','1580963846'),(17,'Technical Manager','Technical Manager',1,'1580963530','1580963865'),(18,'Marketing Manager','Marketing Manager',1,'1580963759','1580963759'),(19,'Business Analyst','Business Analyst',1,'1583807646','1589170891'),(20,'Product Owner','Product Owner',1,'1587529081','1599114434'),(21,'Adminstrative Executive','Adminstrative Executive',1,'1589170347','1589170347'),(22,'SEO Leader','SEO Leader',1,'1589170542','1589170542'),(23,'Developer Leader','Developer Leader',1,'1589170807','1598341140'),(24,'Marketing Content Leader','Marketing Content Leader',1,'1589171112','1589171112'),(25,'Technical Consultant','Technical Consultant',1,'1589773196','1589773196'),(26,'Talent Internship','Talent Internship',1,'1598343422','1598343422'),(27,'System Administrator','System Administrator',1,'1598410990','1598410990'),(28,'Product Marketing Executive ','Product Marketing Executive ',1,'1603182448','1603182448'),(29,'Marketing Executive','Marketing Executive',1,'1606988295','1606988295'),(30,'Sale Marketing Executive','Sale Marketing Executive',1,'1610337183','1610337183'),(31,'Professional Software Dev','Professional Software Developer',0,'1625104049','1625104098'),(32,'Senior Advisor','Senior Advisor',1,'1627352164','1627352164'),(33,'Sale & MKT','Sale & MKT',1,'1628217153','1628217153'),(34,'Digital Marketing Executive','Digital Marketing Executive',1,'1630910924','1630910924'),(35,'Technical Leader','Technical Leader',1,'1630910978','1630910978'),(36,'Customer Support Leader','Customer Support Leader',1,'1630911017','1630911017'),(37,'Intern Business Development','Intern Business Development',1,'1646104839','1646105020'),(38,'Project Assistant Internship','Project Assistant Internship',1,'1649037606','1649043555'),(39,'Business Development','Business Development',1,'1651734426','1651734426'),(40,'Data Entry','Data Entry',1,'1654480718','1654480718'),(41,'Admin Assistant','Admin Assistant',1,'1654480807','1654480807'),(42,'Branding Executive','Branding Executive',1,'1655781782','1655781782'),(43,'Project Coordinator','Project Coordinator',1,'1658730955','1658730955'),(44,'Quality Assurance','Quality Assurance',1,'1659492374','1659492374'),(45,'Division Assistant','Division Assistant',1,'1659931401','1659931401'),(46,'Business Development Leader','Business Development Leader',1,'1659949696','1659949696'),(47,'Data Leader','Data Leader',1,'1659949821','1659949821'),(48,'Business Analyst Intern ','Business Analyst Intern ',1,'1663638887','1663638887'),(49,'Digital Marketing Leader','Digital Marketing Leader',1,'1666238725','1666238725'),(50,'Compensation And Benefit Executive','Compensation And Benefit Executive',1,'1669000999','1669000999'),(51,'Product Management Assistant','Product Management Assistant',1,'1669081855','1669081855'),(52,'Tester Intern','Tester Intern',1,'1671420379','1671420379'),(53,'Team Leader','Team Leader',1,'1675851526','1675851526'),(54,'Operation Manager','Operation Manager',1,'1675851711','1675851711'),(55,'SEO Specialist','SEO Specialist',1,'1685496705','1685496705'),(56,'Project Management Intern','Project Management Intern',1,'1687164337','1687164337'),(57,'Project Management Assistant Intern','Project Management Assistant Intern',1,'1687165271','1698745713'),(58,'Product Marketing','Product Marketing',1,'1689754596','1689754596'),(59,'SEO Intern','SEO Intern',1,'1694687175','1694687175'),(60,'Product Lead','Product Lead',1,'1701419127','1701419127'),(61,'Experienced Business Analyst','Experienced Business Analyst',1,'1712560336','1712560336');
/*!40000 ALTER TABLE `user_position` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-05-27  0:56:30
