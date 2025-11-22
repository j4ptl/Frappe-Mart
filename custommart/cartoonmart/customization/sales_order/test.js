frappe.ui.form.on('Sales Order', {
    refresh: function(frm) {
        let d = new frappe.ui.Dialog({
            title: 'Enter Employee Details',
            fields: [
                {
                    label: 'First Name',
                    fieldname: 'first_name',
                    fieldtype: 'Data',
                    reqd: 1
                },
                {
                    label: 'Last Name',
                    fieldname: 'last_name',
                    fieldtype: 'Data'
                },
                {
                    label: 'Gender',
                    fieldname: 'gender',
                    fieldtype: 'Select',
                    options: ['Male', 'Female', 'Other']
                },
				{
                    label: 'Status',
                    fieldname: 'status',
                    fieldtype: 'Select',
                    options: ['Active']
                },
				{
					label: 'Date of Birth',
					fieldname: 'date_of_birth',
					fieldtype:'Date'
				},
				{
					label: 'Date of Joining',
					fieldname: 'date_of_joining',
					fieldtype:'Date'
				}
            ],
            size: 'small',
            primary_action_label: 'Create Employee',
            primary_action(values) {
                frappe.call({
                    method: 'custommart.cartoonmart.customization.sales_order.sales_order.create_employee_link',
                    args: {
                        data: values
                    },
                    callback: function(r) {
                        if (!r.exc) {
                            frappe.msgprint({
                                message: 'Employee created successfully!',
                                indicator: 'blue'
                            });
                            d.hide();
                        }
                    }
                });
            }
        });

        // Optional: Add custom button to trigger the dialog manually
        frm.add_custom_button('Add Employee', () => d.show());
    }
});
