package carrentalpackage.Carrental.Service;

import carrentalpackage.Carrental.DTO.AdminDto;
import carrentalpackage.Carrental.Entity.AdminEntity;
import carrentalpackage.Carrental.Respository.AdminRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class Adminservice {
    @Autowired
    private AdminRepository adminRepository; //query logic =>save=>insert ,findall=>seletion * from admin,findid =>seletion * from admin where id=?   object creation

    public  String Adminreglogic(AdminDto adminDto){
        AdminEntity savedata=new AdminEntity(adminDto.getAdminid(), adminDto.getRole(), adminDto.getPassword());
        adminRepository.save(savedata);
        return "admin data stored successfull";
    }

}
