package carrentalpackage.Carrental.Controller;

import carrentalpackage.Carrental.DTO.AdminDto;
import carrentalpackage.Carrental.Service.Adminservice;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin //=>crossorgin
@RequestMapping("/admin")
public class AdminController {
    // =>request or response =>postmapping=>insert,getmapping=>select,putmapping=>update,deletemapping=>delete
    @GetMapping("/get")
    public String Checkget(){
        return "hello world";
    }
    @Autowired
   private Adminservice adminservice;

    @PostMapping("/reg")
    public  String  AdminRegister(@RequestBody AdminDto adminDto){
        return adminservice.Adminreglogic(adminDto);

    }

    @GetMapping("/Display_admin")
    public List<AdminDto> AdminDisplayAll(){
        return adminservice.Displayalllogic();
    }
    @GetMapping("/Display_particular/{id}")
    public  List<AdminDto> Displayparticular(@PathVariable(name = "id")int id){
        return adminservice.Displayparticularlogic(id);
    }
}
