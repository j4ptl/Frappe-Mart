import frappe
from frappe.model.mapper import get_mapped_doc
@frappe.whitelist()
def make_purchase_order_recept(source_name, target_doc=None):
    doc = get_mapped_doc(
        "Purchase Order",
        source_name,
        {
            "Purchase Order": {
                "doctype" : "Purchase Receipt",
                "field map": {
                    # "supplier" : "supplier",
                    "transaction_date" : "posting_date",

                },
            },
            "Purchase Order Items" : {
                "doctype" : "Purchase Recepit Items",
                "field_map" : {
                    "qty" : "qty",
                    "rate" : "rate",
                },
            }
        },
        target_doc,
    )
    return doc
