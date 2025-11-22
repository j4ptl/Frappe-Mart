frappe.ui.form.on('Purchase Order', {
    refresh: function(frm){
        // frappe.msgprint("hello");
        frm.add_custom_button(__('purchase receipt'), function() {
            frappe.model.open_mapped_doc({
                method : "custommart.cartoonmart.customization.doctype_dd.purchase_list.make_purchase_order_recept",
                frm : frm

            });
        }, __("Tools"));

    }
});
